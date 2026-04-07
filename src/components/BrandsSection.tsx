"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";

interface BrandCardProps {
  name: string;
  description: string;
  tag: string;
  gradient: string;
  accentColor: string;
  image: string;
  index: number;
}

function BrandCard({ name, description, tag, gradient, accentColor, image, index }: BrandCardProps) {
  const { t } = useApp();

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      whileHover={{
        y: -12,
        rotateX: 5,
        rotateY: -5,
        scale: 1.03,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      style={{
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="glass-card"
        style={{
          padding: 0,
          overflow: "hidden",
          cursor: "pointer",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          borderColor: "rgba(0, 191, 255, 0.15)",
        }}
      >
        {/* Card Image Area */}
        <div
          style={{
            height: 200,
            background: gradient,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
            <img 
              src={image} 
              alt={name} 
              style={{ 
                width: "100%", 
                height: "100%", 
                objectFit: "cover",
              }} 
            />

          {/* Tag */}
          <div
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              padding: "4px 12px",
              borderRadius: "var(--radius-full)",
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(10px)",
              color: "white",
              fontSize: "0.8rem",
              fontWeight: 800,
              zIndex: 10,
            }}
          >
            {tag}
          </div>
        </div>

        {/* Card Content */}
        <div style={{ padding: "24px", flex: 1, display: "flex", flexDirection: "column" }}>
          <h3
            style={{
              fontSize: "1.4rem",
              fontWeight: 800,
              marginBottom: 8,
              color: "var(--text-primary)",
              letterSpacing: "-0.01em",
            }}
          >
            {name}
          </h3>
          <p
            style={{
              fontSize: "0.9rem",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              flex: 1,
              marginBottom: 20,
            }}
          >
            {description}
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: "auto" }}>
            <motion.a
              href="https://wa.me/971586024030"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 0 20px rgba(0, 191, 255, 0.5)",
                borderColor: "rgba(0, 191, 255, 0.8)"
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "10px 24px",
                borderRadius: "var(--radius-full)",
                background: "rgba(0, 191, 255, 0.1)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(0, 191, 255, 0.3)",
                color: "var(--color-primary)",
                fontSize: "0.85rem",
                fontWeight: 700,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                transition: "all var(--transition-smooth)",
              }}
            >
              <span style={{ fontSize: "1.1rem" }}>💬</span> {t.brands.orderVia}
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function BrandsSection() {
  const { t } = useApp();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const brands = [
    {
      ...t.brands.goGreek,
      gradient: "linear-gradient(135deg, #102a3a, #1a5276, #2e86c1)",
      accentColor: "#2e86c1",
      image: "/images/go-greek.png",
    },
    {
      ...t.brands.goPasta,
      gradient: "linear-gradient(135deg, #4d100a, #922b21, #e74c3c)",
      accentColor: "#e74c3c",
      image: "/images/go-pasta.png",
    },
    {
      ...t.brands.goHealthy,
      gradient: "linear-gradient(135deg, #103a1f, #1e8449, #27ae60)",
      accentColor: "#27ae60",
      image: "/images/go-healthy.png",
    },
    {
      ...t.brands.chickenNow,
      gradient: "linear-gradient(135deg, #5a4b08, #b7950b, #f39c12)",
      accentColor: "#f39c12",
      image: "/images/chicken-now.png",
    },
  ];

  return (
    <section
      id="brands"
      ref={sectionRef}
      style={{
        padding: "100px 24px",
        background: "var(--bg-primary)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ type: "spring", delay: 0.2 }}
            style={{
              display: "inline-block",
              padding: "6px 20px",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--color-primary)",
              color: "var(--color-primary)",
              fontSize: "0.85rem",
              fontWeight: 600,
              marginBottom: 16,
            }}
          >
            🍽️ Portfolio
          </motion.div>
          <h2 className="section-title" style={{ textAlign: "center" }}>
            {t.brands.title}
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            {t.brands.subtitle}
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 28,
          }}
        >
          {brands.map((brand, i) => (
            <BrandCard key={brand.name} {...brand} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
