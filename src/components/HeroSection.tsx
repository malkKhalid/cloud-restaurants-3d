"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";

/* Chef Hat SVG Logo Component */
function ChefHatLogo({ size = 200 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Cloud / Chef Hat */}
      <ellipse cx="100" cy="80" rx="65" ry="50" fill="#00BFFF" opacity="0.9" />
      <ellipse cx="60" cy="85" rx="35" ry="30" fill="#00BFFF" opacity="0.8" />
      <ellipse cx="140" cy="85" rx="35" ry="30" fill="#00BFFF" opacity="0.8" />
      <ellipse cx="100" cy="70" rx="40" ry="32" fill="#00BFFF" />
      {/* Hat Band */}
      <rect x="55" y="115" width="90" height="20" rx="4" fill="white" opacity="0.95" />
      <rect x="55" y="115" width="90" height="3" rx="1.5" fill="#00BFFF" opacity="0.4" />
      {/* Cutlery - Fork */}
      <g transform="translate(72, 40) rotate(-10)">
        <rect x="0" y="0" width="3" height="45" rx="1.5" fill="white" opacity="0.9" />
        <rect x="-4" y="0" width="3" height="20" rx="1.5" fill="white" opacity="0.9" />
        <rect x="4" y="0" width="3" height="20" rx="1.5" fill="white" opacity="0.9" />
      </g>
      {/* Cutlery - Knife */}
      <g transform="translate(108, 38) rotate(8)">
        <rect x="0" y="0" width="4" height="48" rx="2" fill="white" opacity="0.9" />
        <path d="M4 0 L12 5 L4 25 Z" fill="white" opacity="0.7" />
      </g>
      {/* Cutlery - Spoon */}
      <g transform="translate(125, 42) rotate(15)">
        <rect x="0" y="12" width="3" height="35" rx="1.5" fill="white" opacity="0.9" />
        <ellipse cx="1.5" cy="7" rx="7" ry="9" fill="white" opacity="0.8" />
      </g>
      {/* Glow Ring */}
      <circle cx="100" cy="90" r="75" stroke="#00BFFF" strokeWidth="1" fill="none" opacity="0.15" />
      <circle cx="100" cy="90" r="85" stroke="#00BFFF" strokeWidth="0.5" fill="none" opacity="0.08" />
    </svg>
  );
}

/* Floating 3D ingredient with multi-speed parallax */
function FloatingIngredient({
  emoji,
  size,
  x,
  y,
  speed,
  mouseX,
  mouseY,
  scrollProgress,
  delay,
}: {
  emoji: string;
  size: number;
  x: number;
  y: number;
  speed: number;
  mouseX: number;
  mouseY: number;
  scrollProgress: number;
  delay: number;
}) {
  // Z-axis: items move from background to foreground on scroll
  const zScale = 1 + scrollProgress * speed * 0.3;
  const zOpacity = Math.min(1, 0.3 + scrollProgress * speed * 0.4);
  const parallaxX = mouseX * speed * 8;
  const parallaxY = mouseY * speed * 8;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: -45 }}
      animate={{
        opacity: zOpacity,
        scale: zScale,
        rotate: 0,
        x: parallaxX,
        y: parallaxY,
      }}
      transition={{
        opacity: { duration: 1.2, delay },
        scale: { duration: 1.2, delay, type: "spring", stiffness: 80 },
        rotate: { duration: 1.5, delay },
        x: { type: "spring", stiffness: 40, damping: 25 },
        y: { type: "spring", stiffness: 40, damping: 25 },
      }}
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        fontSize: size,
        filter: `blur(${speed < 2 ? 2 : 0}px) drop-shadow(0 0 ${speed * 4}px rgba(0,191,255,0.15))`,
        zIndex: Math.round(speed),
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      {emoji}
    </motion.div>
  );
}

/* Turquoise particle field */
function ParticleField() {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 50 }).map((_, i) => {
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const size = Math.random() * 3 + 1;
        const duration = Math.random() * 10 + 8;
        const isTurquoise = Math.random() > 0.3;
        return (
          <motion.div
            key={i}
            initial={{ x: `${startX}vw`, y: `${startY}vh`, opacity: 0 }}
            animate={{
              y: [`${startY}vh`, `${startY - 30}vh`],
              opacity: [0, isTurquoise ? 0.5 : 0.15, 0],
            }}
            transition={{ duration, repeat: Infinity, delay: Math.random() * 5 }}
            style={{
              position: "absolute",
              width: size,
              height: size,
              borderRadius: "50%",
              background: isTurquoise
                ? `rgba(0, 191, 255, ${Math.random() * 0.6 + 0.2})`
                : `rgba(255, 255, 255, ${Math.random() * 0.2 + 0.05})`,
              boxShadow: isTurquoise ? `0 0 ${size * 3}px rgba(0,191,255,0.3)` : "none",
            }}
          />
        );
      })}
    </div>
  );
}

export default function HeroSection() {
  const { t } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const logoScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);
  const logoOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const logoY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const auraScale = useTransform(scrollYProgress, [0, 0.5], [1, 2.5]);
  const auraOpacity = useTransform(scrollYProgress, [0, 0.5], [0.15, 0]);

  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const [scrollVal, setScrollVal] = useState(0);

  useEffect(() => {
    const unsubscribe = springProgress.on("change", (v) => setScrollVal(v));
    return unsubscribe;
  }, [springProgress]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const floatingItems = [
    { emoji: "🥙", size: 55, x: 8, y: 18, speed: 4.5, delay: 0.3 },
    { emoji: "🍝", size: 50, x: 82, y: 22, speed: 3.5, delay: 0.5 },
    { emoji: "🥗", size: 48, x: 12, y: 72, speed: 3, delay: 0.7 },
    { emoji: "🍗", size: 52, x: 88, y: 68, speed: 4, delay: 0.4 },
    { emoji: "🍅", size: 32, x: 22, y: 38, speed: 1.5, delay: 0.9 },
    { emoji: "🧀", size: 28, x: 72, y: 12, speed: 1, delay: 1.1 },
    { emoji: "🌿", size: 26, x: 65, y: 78, speed: 1.2, delay: 1.3 },
    { emoji: "🫒", size: 30, x: 38, y: 82, speed: 2, delay: 0.6 },
    { emoji: "🍋", size: 30, x: 92, y: 42, speed: 1.8, delay: 0.8 },
    { emoji: "🌶️", size: 28, x: 4, y: 52, speed: 2.5, delay: 1.0 },
    { emoji: "🍕", size: 40, x: 50, y: 8, speed: 2, delay: 0.5 },
    { emoji: "🥑", size: 34, x: 30, y: 60, speed: 1.5, delay: 1.2 },
  ];

  return (
    <section
      id="hero"
      ref={containerRef}
      style={{
        position: "relative",
        minHeight: "110vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "var(--bg-primary)",
      }}
    >
      {/* Deep radial gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(0,191,255,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Turquoise Aura behind logo - expands on scroll */}
      <motion.div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,191,255,0.12) 0%, rgba(0,191,255,0.03) 50%, transparent 70%)",
          scale: auraScale,
          opacity: auraOpacity,
          top: "50%",
          left: "50%",
          x: "-50%",
          y: "-50%",
          pointerEvents: "none",
        }}
      />

      <ParticleField />

      {/* Floating ingredients with Z-axis scroll */}
      {floatingItems.map((item, i) => (
        <FloatingIngredient
          key={i}
          emoji={item.emoji}
          size={item.size}
          x={item.x}
          y={item.y}
          speed={item.speed}
          mouseX={mousePos.x}
          mouseY={mousePos.y}
          scrollProgress={scrollVal}
          delay={item.delay}
        />
      ))}

      {/* Main Content */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 24px" }}>
        {/* Floating Chef Hat Logo - shrinks & dives on scroll */}
        <motion.div
          style={{
            scale: logoScale,
            opacity: logoOpacity,
            y: logoY,
            marginBottom: 24,
          }}
        >
          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              display: "inline-block",
              animation: "turquoise-pulse 3s ease-in-out infinite",
              borderRadius: "50%",
            }}
          >
            <ChefHatLogo size={180} />
          </motion.div>
        </motion.div>

        <motion.div style={{ y: textY, opacity: textOpacity }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              display: "inline-block",
              padding: "6px 20px",
              borderRadius: "var(--radius-full)",
              border: "1px solid rgba(0,191,255,0.2)",
              background: "rgba(0,191,255,0.06)",
              backdropFilter: "blur(10px)",
              color: "var(--color-primary)",
              fontSize: "0.85rem",
              fontWeight: 600,
              marginBottom: 20,
              letterSpacing: "0.05em",
            }}
          >
            ☁️ Dubai Marina
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              maxWidth: 780,
              margin: "0 auto 20px",
            }}
          >
            {t.hero.headline.split(" ").map((word, i, arr) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.08 }}
                style={{
                  display: "inline-block",
                  marginRight: 10,
                  marginLeft: 4,
                  color:
                    i >= Math.floor(arr.length / 2) - 1 && i <= Math.floor(arr.length / 2)
                      ? "var(--color-primary)"
                      : "var(--text-primary)",
                  textShadow:
                    i >= Math.floor(arr.length / 2) - 1 && i <= Math.floor(arr.length / 2)
                      ? "0 0 40px rgba(0,191,255,0.3)"
                      : "none",
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            style={{
              fontSize: "clamp(1rem, 2.2vw, 1.2rem)",
              color: "var(--text-secondary)",
              maxWidth: 560,
              margin: "0 auto 36px",
              lineHeight: 1.7,
            }}
          >
            {t.hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}
          >
            <motion.a
              href="#brands"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
              style={{ fontSize: "1rem", padding: "15px 36px" }}
            >
              {t.hero.cta}
            </motion.a>
            <motion.a
              href="https://wa.me/971586024030"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
              style={{ fontSize: "1rem", padding: "13px 32px" }}
            >
              💬 WhatsApp
            </motion.a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
            style={{ marginTop: 50, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}
          >
            <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              style={{
                width: 22,
                height: 36,
                borderRadius: 11,
                border: "1.5px solid rgba(0,191,255,0.3)",
                position: "relative",
              }}
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                style={{
                  width: 3,
                  height: 7,
                  borderRadius: 2,
                  background: "var(--color-primary)",
                  position: "absolute",
                  top: 5,
                  left: "50%",
                  transform: "translateX(-50%)",
                  boxShadow: "0 0 8px rgba(0,191,255,0.5)",
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
