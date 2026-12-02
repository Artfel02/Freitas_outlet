"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";

const ShoeScene = dynamic(() => import("@/components/shoe-scene"), {
  ssr: false,
  loading: () => <div className="shoe-scene-loading" aria-hidden="true" />,
});

export function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="shoe-scene"
      aria-label="Modelo 3D de um tênis Freitas Outlet"
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <ShoeScene />
    </motion.div>
  );
}
