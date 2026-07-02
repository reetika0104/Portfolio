"use client";

import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";

/**
 * Brief branded loading overlay shown on first paint.
 */
export function LoadingScreen() {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-surface-light dark:bg-charcoal"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-brand text-2xl font-bold text-white shadow-glow"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            >
              RY
            </motion.div>
            <div className="h-1 w-32 overflow-hidden rounded-full bg-lavender-100 dark:bg-charcoal-lighter">
              <motion.div
                className="h-full bg-gradient-brand"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
