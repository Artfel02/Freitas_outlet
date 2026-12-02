import { NextResponse } from "next/server";
import { z } from "zod";
import { getPrisma } from "@/lib/db/prisma";
import { getStripe } from "@/lib/stripe";

const checkoutSchema = z.object({
  email: z.string().trim().email().max(254),
  items: z
    .array(
      z.object({
        sizeId: z.string().min(1),
        quantity: z.number().int().min(1).max(10),
      }),
    )
    .min(1)
    .max(20)
    .superRefine((items, context) => {
      const sizeIds = new Set<string>();
      for (const [index, item] of items.entries()) {
        if (sizeIds.has(item.sizeId)) {
          context.addIssue({
            code: "custom",
            path: [index, "sizeId"],
            message: "Tamanhos duplicados na sacola.",
          });
        }
        sizeIds.add(item.sizeId);
      }
    }),
});

class CheckoutError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function releaseOrderReservation(orderId: string) {
  const prisma = getPrisma();
  await prisma.$transaction(async (transaction) => {
    const order = await transaction.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!order) return;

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
      data: { status: "CANCELLED" },
    });
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Envie um corpo JSON válido." },
      { status: 400 },
    );
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Confira o e-mail e os itens da sacola." },
      { status: 400 },
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "O banco de dados não está configurado." },
      { status: 503 },
    );
  }
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "O pagamento ainda não está configurado. Tente novamente mais tarde." },
      { status: 503 },
    );
  }
  if (!process.env.NEXT_PUBLIC_SITE_URL) {
    return NextResponse.json(
      { error: "A URL pública da loja não está configurada." },
      { status: 503 },
    );
  }

  let siteUrl: string;
  try {
    const configuredUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL);
    if (!["http:", "https:"].includes(configuredUrl.protocol)) {
      throw new Error("A URL da loja precisa usar HTTP ou HTTPS.");
    }
    siteUrl = configuredUrl.origin;
  } catch (error) {
    console.error("A URL pública da loja está inválida.", error);
    return NextResponse.json(
      { error: "A URL pública da loja está configurada incorretamente." },
      { status: 500 },
    );
  }

  const prisma = getPrisma();
  let orderId: string | undefined;

  try {
    const order = await prisma.$transaction(async (transaction) => {
      const requestedItems = parsed.data.items;
      const sizes = await transaction.productSize.findMany({
        where: { id: { in: requestedItems.map((item) => item.sizeId) } },
        include: { product: true },
      });
      const sizesById = new Map(sizes.map((size) => [size.id, size]));
      const verifiedItems = requestedItems.map((requested) => {
        const size = sizesById.get(requested.sizeId);
        if (!size || !size.product.isActive) {
          throw new CheckoutError(
            "Um dos produtos não está disponível para venda.",
            409,
          );
        }
        if (size.product.price.toNumber() <= 0) {
          throw new CheckoutError(
            "O preço de um dos produtos ainda não foi configurado.",
            409,
          );
        }
        if (size.stock < requested.quantity) {
          throw new CheckoutError(
            `Estoque insuficiente para ${size.product.brand} ${size.product.name}, tamanho ${size.size}.`,
            409,
          );
        }
        return { requested, size };
      });

      for (const { requested, size } of verifiedItems) {
        const reservation = await transaction.productSize.updateMany({
          where: {
            id: size.id,
            stock: { gte: requested.quantity },
          },
          data: { stock: { decrement: requested.quantity } },
        });
        if (!reservation.count) {
          throw new CheckoutError(
            `O estoque do tamanho ${size.size} acabou. Atualize a sacola.`,
            409,
          );
        }
      }

      const subtotalCents = verifiedItems.reduce(
        (sum, { requested, size }) =>
          sum + Math.round(size.product.price.toNumber() * 100) * requested.quantity,
        0,
      );
      const subtotal = subtotalCents / 100;
      const createdOrder = await transaction.order.create({
        data: {
          email: parsed.data.email.toLowerCase(),
          subtotal,
          shippingCost: 0,
          total: subtotal,
          shippingAddress: { status: "awaiting_checkout" },
          items: {
            create: verifiedItems.map(({ requested, size }) => ({
              productId: size.productId,
              productSizeId: size.id,
              productName: size.product.name,
              brand: size.product.brand,
              size: size.size,
              unitPrice: size.product.price,
              quantity: requested.quantity,
            })),
          },
          payment: {
            create: {
              provider: "stripe",
              amount: subtotal,
            },
          },
        },
        select: { id: true },
      });

      return { id: createdOrder.id, items: verifiedItems };
    });
    orderId = order.id;

    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      allowed_payment_method_types: ["card", "pix"],
      customer_email: parsed.data.email.toLowerCase(),
      client_reference_id: order.id,
      metadata: { orderId: order.id },
      line_items: order.items.map(({ requested, size }) => ({
        quantity: requested.quantity,
        price_data: {
          currency: "brl",
          unit_amount: Math.round(size.product.price.toNumber() * 100),
          product_data: {
            name: `${size.product.brand} ${size.product.name} - ${size.color ?? "cor única"} - ${size.size}`,
          },
        },
      })),
      shipping_address_collection: { allowed_countries: ["BR"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: 0, currency: "brl" },
            display_name: "Frete grátis",
          },
        },
      ],
      success_url: `${siteUrl}/checkout/sucesso?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cart`,
    });

    if (!session.url) {
      throw new Error("A Stripe não retornou uma URL para o checkout.");
    }

    await prisma.payment.update({
      where: { orderId: order.id },
      data: { providerPaymentId: session.id },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    if (orderId) {
      try {
        await releaseOrderReservation(orderId);
      } catch (releaseError) {
        console.error("Não foi possível liberar o estoque reservado.", releaseError);
        return NextResponse.json(
          { error: "Falha ao iniciar o pagamento e ao liberar o estoque. Contate o suporte." },
          { status: 500 },
        );
      }
    }
    if (error instanceof CheckoutError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    console.error("Falha ao criar uma sessão de checkout Stripe.", error);
    return NextResponse.json(
      { error: "Não foi possível iniciar o pagamento. Tente novamente." },
      { status: 502 },
    );
  }
}
