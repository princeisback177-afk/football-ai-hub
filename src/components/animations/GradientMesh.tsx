"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function GradientMesh() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Generate random particles once
  const particles = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-background">
      {/* Animated Gradient Mesh Overlay */}
      <motion.div 
        className="absolute inset-[-50%] w-[200%] h-[200%] opacity-20"
        style={{
          background: "radial-gradient(circle at 50% 50%, #2563EB 0%, transparent 40%), radial-gradient(circle at 80% 20%, #06B6D4 0%, transparent 30%), radial-gradient(circle at 20% 80%, #F59E0B 0%, transparent 40%)",
          filter: "blur(80px)"
        }}
        animate={{
          transform: [
            "translate(0%, 0%) rotate(0deg)",
            "translate(-5%, -5%) rotate(5deg)",
            "translate(2%, 4%) rotate(-2deg)",
            "translate(0%, 0%) rotate(0deg)"
          ]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Floating Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/40 shadow-[0_0_10px_rgba(37,99,235,0.8)]"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{ 
          backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }}
      />
    </div>
  );
}
