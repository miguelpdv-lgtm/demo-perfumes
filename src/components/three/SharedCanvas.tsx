"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const SharedCanvasInner = dynamic(() => import("./SharedCanvasInner"), {
  ssr: false,
  loading: () => null,
});

/**
 * Fixed, full-viewport host layer for the shared WebGL canvas. Sits above the
 * page background but below the nav, grain and cursor; transparent except where
 * a <View> renders, and click-through everywhere.
 */
export function SharedCanvas() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden
    >
      <SharedCanvasInner />
    </motion.div>
  );
}
