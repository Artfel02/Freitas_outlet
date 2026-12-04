import { getPrisma } from "@/lib/db/prisma";
import { formatPrice } from "@/lib/format";

const OWNER_PHONE = "558198960289";

type ShippingAddress = {
  recipient?: string;
  line1?: string;
  line2?: string | null;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
};

function formatAddress(value: unknown) {
  if (!value || typeof value !== "object") return "Endereço não informado";
  const address = value as ShippingAddress;
  if (!address.line1) return "Endereço não informado";
  return [address.line1, address.line2, `${address.city ?? ""}${address.state ? ` - ${address.state}` : ""}`, address.postalCode ? `CEP ${address.postalCode}` : "", address.country]
    .filter(Boolean)
    .join(", ");
}

function getAbsoluteImageUrl(url: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) throw new Error("NEXT_PUBLIC_SITE_URL é necessário para enviar a foto ao WhatsApp.");
  const imageUrl = new URL(url, siteUrl);
  if (imageUrl.protocol !== "https:") throw new Error("A foto do produto precisa estar disponível por HTTPS para o WhatsApp.");
  return imageUrl.toString();
}

export async function sendPaidOrderToWhatsApp(orderId: string) {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const templateName = process.env.WHATSAPP_ORDER_TEMPLATE;
  const language = process.env.WHATSAPP_TEMPLATE_LANGUAGE ?? "pt_BR";
  const apiVersion = process.env.WHATSAPP_API_VERSION ?? "v27.0";
  if (!phoneNumberId || !accessToken || !templateName) {
    throw new Error("WhatsApp Cloud API não configurada: defina WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_ACCESS_TOKEN e WHATSAPP_ORDER_TEMPLATE.");
  }

  const order = await getPrisma().order.findUnique({
    where: { id: orderId },
    include: {
      items: {
        include: {
          product: { include: { images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] } } },
        },
      },
    },
  });
  if (!order) throw new Error(`Pedido ${orderId} não encontrado para envio no WhatsApp.`);

  const address = order.shippingAddress as ShippingAddress;
  const recipient = address.recipient ?? "Não informado";
  const formattedAddress = formatAddress(address);
  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  for (const item of order.items) {
    const productImage = item.product?.images[0]?.url;
    if (!productImage) throw new Error(`O item ${item.productName} não possui foto cadastrada.`);

    const bodyParameters = [
      order.id,
      `${item.brand} ${item.productName}`,
      item.size,
      String(item.quantity),
      recipient,
      formattedAddress,
      order.email,
      formatPrice(item.unitPrice.toNumber() * item.quantity),
    ].map((text) => ({ type: "text", text }));

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: OWNER_PHONE,
        type: "template",
        template: {
          name: templateName,
          language: { code: language },
          components: [
            { type: "header", parameters: [{ type: "image", image: { link: getAbsoluteImageUrl(productImage) } }] },
            { type: "body", parameters: bodyParameters },
          ],
        },
      }),
    });
    if (!response.ok) {
      const failure = await response.text();
      throw new Error(`WhatsApp Cloud API rejeitou o pedido ${order.id} (HTTP ${response.status}): ${failure}`);
    }
  }
}
