import { redirect } from "next/navigation";
import { CheckoutSuccess } from "@/components/checkout-success";
import { getStripe } from "@/lib/stripe";

type CheckoutSuccessPageProps = {
  searchParams: Promise<{ session_id?: string | string[] }>;
};

export default async function CheckoutSuccessPage({
  searchParams,
}: CheckoutSuccessPageProps) {
  const { session_id: sessionId } = await searchParams;
  if (typeof sessionId !== "string" || !process.env.STRIPE_SECRET_KEY) {
    redirect("/cart");
  }

  const session = await getStripe().checkout.sessions.retrieve(sessionId);
  if (session.status !== "complete") {
    redirect("/cart");
  }

  return <CheckoutSuccess />;
}
