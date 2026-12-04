"use client";

import dynamic from "next/dynamic";

const ShoeScene = dynamic(() => import("@/components/shoe-scene"), {
  ssr: false,
  loading: () => <div className="shoe-scene-loading" aria-hidden="true" />,
});

export function PaymentVisual() {
  return <div className="payment-shoe-scene"><ShoeScene /></div>;
}
