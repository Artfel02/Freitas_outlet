import { NextResponse } from "next/server";
import { z } from "zod";
import { getProducts } from "@/lib/products";

const querySchema = z.object({
  search: z.string().trim().max(100).optional(),
  category: z.string().trim().min(1).max(100).optional(),
  collection: z.enum(["featured", "new"]).optional(),
  gender: z.enum(["MEN", "WOMEN", "KIDS", "UNISEX"]).optional(),
  limit: z.coerce.number().int().min(1).max(48).default(24),
});

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const parsed = querySchema.safeParse({
    search: searchParams.get("search") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    collection: searchParams.get("collection") ?? undefined,
    gender: searchParams.get("gender") ?? undefined,
    limit: searchParams.get("limit") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Parâmetros de busca inválidos.", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "O catálogo ainda não está configurado. Defina DATABASE_URL." },
      { status: 503 },
    );
  }

  try {
    const products = await getProducts(parsed.data);
    return NextResponse.json({ data: products });
  } catch (error) {
    console.error("Falha ao carregar o catálogo de produtos.", error);
    return NextResponse.json(
      { error: "Não foi possível carregar o catálogo no momento." },
      { status: 500 },
    );
  }
}
