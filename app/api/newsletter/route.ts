import { NextResponse } from "next/server";
import { z } from "zod";
import { getPrisma } from "@/lib/db/prisma";

const subscriptionSchema = z.object({
  email: z.string().trim().email().max(254),
  consent: z.literal(true),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Envie um corpo JSON válido." }, { status: 400 });
  }

  const parsed = subscriptionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Informe um e-mail válido e aceite receber novidades." },
      { status: 400 },
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "O cadastro da newsletter ainda não está configurado." },
      { status: 503 },
    );
  }

  try {
    const email = parsed.data.email.toLowerCase();
    await getPrisma().newsletterSubscriber.upsert({
      where: { email },
      create: { email },
      update: { consentedAt: new Date(), unsubscribedAt: null },
    });

    return NextResponse.json(
      { message: "Inscrição confirmada. Obrigado por escolher a Freitas Outlet." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Falha ao registrar inscrição na newsletter.", error);
    return NextResponse.json(
      { error: "Não foi possível concluir a inscrição agora." },
      { status: 500 },
    );
  }
}
