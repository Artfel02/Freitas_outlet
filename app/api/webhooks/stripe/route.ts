import { NextResponse } from "next/server";
import Stripe from "stripe";
import { Prisma } from "@/app/generated/prisma/client";
import { getPrisma } from "@/lib/db/prisma";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

async function updateCompletedCheckout(
  session: Stripe.Checkout.Session,
  isAsyncPaymentSuccess: boolean,
) {
  const orderId = session.metadata?.orderId;
  if (!orderId) return;

  const shippingDetails = session.collected_information?.shipping_details;
  const shippingAddress: Prisma.InputJsonValue | undefined =
    shippingDetails
      ? {
          recipient: shippingDetails.name,
          line1: shippingDetails.address.line1,
          line2: shippingDetails.address.line2,
          city: shippingDetails.address.city,
          state: shippingDetails.address.state,
          postalCode: shippingDetails.address.postal_code,
          country: shippingDetails.address.country,
        }
      : undefined;
  const isPaid = isAsyncPaymentSuccess || session.payment_status === "paid";

  await getPrisma().$transaction(async (transaction) => {
    const order = await transaction.order.findUnique({
      where: { id: orderId },
      select: { id: true, email: true },
    });
    if (!order) {
      throw new Error(`Pedido ${orderId} não foi encontrado para a sessão Stripe.`);
    }

    await transaction.order.update({
      where: { id: orderId },
      data: {
        email: session.customer_details?.email ?? session.customer_email ?? order.email,
        ...(shippingAddress ? { shippingAddress } : {}),
        ...(isPaid ? { status: "PAID" as const } : {}),
      },
    });
    await transaction.payment.update({
      where: { orderId },
      data: {
        provider: "stripe",
        providerPaymentId: session.id,
        status: isPaid ? "APPROVED" : "PENDING",
        method:
          session.payment_method_types.length === 1
            ? session.payment_method_types[0]
            : null,
        rawStatus: {
          sessionId: session.id,
          sessionStatus: session.status,
          paymentStatus: session.payment_status,
        },
        approvedAt: isPaid ? new Date() : null,
      },
    });
  });
}

async function cancelPendingCheckout(session: Stripe.Checkout.Session, eventType: string) {
  const orderId = session.metadata?.orderId;
  if (!orderId) return;

  const prisma = getPrisma();
  await prisma.$transaction(async (transaction) => {
    const order = await transaction.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!order) {
      throw new Error(`Pedido ${orderId} não foi encontrado para a sessão Stripe.`);
    }

    const cancelled = await transaction.order.updateMany({
      where: { id: orderId, status: "PENDING" },
      data: { status: "CANCELLED" },
    });
    if (!cancelled.count) return;

    for (const item of order.items) {
      if (item.productSizeId) {
        await transaction.productSize.update({
          where: { id: item.productSizeId },
          data: { stock: { increment: item.quantity } },
        });
      }
    }

    await transaction.payment.update({
      where: { orderId },
      data: {
        status:
          eventType === "checkout.session.async_payment_failed"
            ? "REJECTED"
            : "CANCELLED",
        rawStatus: { sessionId: session.id, sessionStatus: session.status },
      },
    });
  });
}

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !webhookSecret) {
    return NextResponse.json(
      { error: "Assinatura ou segredo do webhook Stripe ausente." },
      { status: webhookSecret ? 400 : 503 },
    );
  }

  if (!process.env.DATABASE_URL || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "O webhook Stripe não está configurado." },
      { status: 503 },
    );
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(
      await request.text(),
      signature,
      webhookSecret,
    );
  } catch (error) {
    console.error("Não foi possível validar a assinatura do webhook Stripe.", error);
    return NextResponse.json(
      { error: "Assinatura Stripe inválida." },
      { status: 400 },
    );
  }

  try {
    const session = event.data.object as Stripe.Checkout.Session;
    if (event.type === "checkout.session.completed") {
      await updateCompletedCheckout(session, false);
    } else if (event.type === "checkout.session.async_payment_succeeded") {
      await updateCompletedCheckout(session, true);
    } else if (
      event.type === "checkout.session.expired" ||
      event.type === "checkout.session.async_payment_failed"
    ) {
      await cancelPendingCheckout(session, event.type);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error(`Falha ao processar o evento Stripe ${event.type}.`, error);
    return NextResponse.json(
      { error: "Não foi possível processar o evento Stripe." },
      { status: 500 },
    );
  }
}
