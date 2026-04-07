"use client";

import { motion } from "framer-motion";

export default function FloatingLogoBackground() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: -1,
        overflow: "hidden",
        opacity: 0.25,
      }}
    >
      {/* 
        A blurred, distorted logo-like element.
        Using the turquoise color and a soft white/turquoise aura.
      */}
      <motion.div
        animate={{
          x: ["-10%", "10%", "-10%"],
          y: ["-5%", "5%", "-5%"],
          rotate: [0, 5, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: "15%",
          right: "-10%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 191, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 40%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />

      <motion.div
        animate={{
          x: ["5%", "-5%", "5%"],
          y: ["10%", "-10%", "10%"],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          bottom: "5%",
          left: "-5%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 191, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 40%, transparent 70%)",
          filter: "blur(150px)",
        }}
      />
    </div>
  );
}
