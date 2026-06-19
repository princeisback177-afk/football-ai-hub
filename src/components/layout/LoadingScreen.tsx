"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu } from "lucide-react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading AI models
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background overflow-hidden"
        >
          {/* Scanning Line Effect */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-1 bg-primary/50 shadow-[0_0_20px_rgba(37,99,235,0.8)]"
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 3, ease: "linear", repeat: Infinity }}
          />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center"
          >
            {/* Spinning AI Logo */}
            <div className="relative flex items-center justify-center h-32 w-32 mb-8">
              <motion.div
                className="absolute inset-0 rounded-full border-t-2 border-primary border-r-2 border-r-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, ease: "linear", repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border-b-2 border-secondary border-l-2 border-l-transparent"
                animate={{ rotate: -360 }}
                transition={{ duration: 1.5, ease: "linear", repeat: Infinity }}
              />
              <Cpu className="h-10 w-10 text-primary animate-pulse" />
            </div>

            <motion.h2 
              className="text-2xl font-black tracking-widest uppercase text-foreground mb-2"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Initializing Engine
            </motion.h2>
            
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
              <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}>Loading Neural Nets</motion.span>
              <span className="opacity-50">•</span>
              <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}>Syncing Telemetry</motion.span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
