"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";

const features = [
  { icon: "🏗️", key: "feature1" as const },
  { icon: "📱", key: "feature2" as const },
  { icon: "⚙️", key: "feature3" as const },
];

export default function B2BSection() {
  const { t } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="business"
      ref={ref}
      style={{
        padding: "100px 24px",
        background: "var(--bg-secondary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Maroon accent gradient for B2B */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "40%",
          height: "100%",
          background: "radial-gradient(ellipse at 100% 50%, rgba(148,16,55,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "40%",
          height: "60%",
          background: "radial-gradient(ellipse at 0% 100%, rgba(127,128,130,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 2 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: 32 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ type: "spring", delay: 0.2 }}
            style={{
              display: "inline-block",
              padding: "6px 20px",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--color-maroon)",
              color: "var(--color-maroon)",
              fontSize: "0.85rem",
              fontWeight: 600,
              marginBottom: 16,
            }}
          >
            🤝 B2B Solutions
          </motion.div>
          <h2 className="section-title" style={{ textAlign: "center" }}>
            {t.b2b.title}
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            {t.b2b.subtitle}
          </p>
        </motion.div>

        {/* Question Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass"
          style={{
            padding: "24px 32px",
            textAlign: "center",
            marginBottom: 48,
            borderColor: "rgba(148,16,55,0.2)",
            maxWidth: 700,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <p style={{ fontSize: "1.15rem", fontWeight: 600, color: "var(--color-maroon)" }}>
            {t.b2b.question}
          </p>
        </motion.div>

        {/* Features Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 28,
            marginBottom: 48,
          }}
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.key}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card"
              style={{
                padding: 32,
                textAlign: "center",
                borderColor: "rgba(127,128,130,0.15)",
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--color-grey), var(--color-maroon))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                  margin: "0 auto 20px",
                }}
              >
                {feature.icon}
              </div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: 10, color: "var(--text-primary)" }}>
                {t.b2b[`${feature.key}Title`]}
              </h3>
              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                {t.b2b[`${feature.key}Desc`]}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{ textAlign: "center" }}
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "16px 40px",
              background: "linear-gradient(135deg, var(--color-grey), var(--color-maroon))",
              color: "white",
              borderRadius: "var(--radius-full)",
              fontSize: "1.05rem",
              fontWeight: 600,
              textDecoration: "none",
              transition: "all var(--transition-spring)",
              boxShadow: "0 8px 30px rgba(148,16,55,0.25)",
            }}
          >
            {t.b2b.cta}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
