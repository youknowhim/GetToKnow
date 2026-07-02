import React from 'react';
import { motion } from 'framer-motion';

export const PopupReaction = ({ text }: { text: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="flex flex-col items-center justify-center text-center max-w-2xl"
    >
      <div className="absolute inset-0 -z-10 rounded-full bg-white/5 blur-3xl" />
      <h3 className="text-3xl md:text-5xl font-light italic tracking-tight text-white drop-shadow-2xl">
        "{text}"
      </h3>
    </motion.div>
  );
};
