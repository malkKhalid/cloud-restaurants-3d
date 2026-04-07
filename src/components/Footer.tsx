"use client";

import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";

export default function Footer() {
  const { t } = useApp();

  const currentYear = new Date().getFullYear();

  const brands = [
    { name: "Go! Greek", href: "#brands" },
    { name: "Go! Pasta", href: "#brands" },
    { name: "Go! Healthy", href: "#brands" },
    { name: "Chicken Now", href: "#brands" },
  ];

  return (
    <footer
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--glass-border)",
        padding: "60px 24px 30px",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 48,
        }}
      >
        {/* Brand Column */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-deep))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                fontWeight: 900,
                color: "white",
              }}
            >
              CR
            </div>
            <span style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)" }}>
              Cloud Restaurants ME
            </span>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7, maxWidth: 280 }}>
            {t.contact.address}
          </p>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginTop: 8 }}>
            {t.contact.hours}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: 16, color: "var(--text-primary)" }}>
            {t.footer.quickLinks}
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {brands.map((b) => (
              <a
                key={b.name}
                href={b.href}
                style={{
                  textDecoration: "none",
                  color: "var(--text-secondary)",
                  fontSize: "0.9rem",
                  transition: "color var(--transition-fast)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              >
                {b.name}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: 16, color: "var(--text-primary)" }}>
            {t.contact.title}
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <a href={`tel:${t.contact.phone}`} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9rem" }}>
              📞 {t.contact.phone}
            </a>
            <a href={`mailto:${t.contact.email}`} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9rem" }}>
              ✉️ {t.contact.email}
            </a>
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: 16, color: "var(--text-primary)" }}>
            {t.footer.followUs}
          </h4>
          <div style={{ display: "flex", gap: 12 }}>
            {/* WhatsApp */}
            <motion.a
              href="https://wa.me/971586024030"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -4 }}
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "#25D366",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 22,
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(37, 211, 102, 0.3)",
              }}
            >
              💬
            </motion.a>

            {/* Instagram */}
            <motion.a
              href="https://instagram.com/cloudrestaurantme"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -4 }}
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #833AB4, #FD1D1D, #F77737)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 22,
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(131, 58, 180, 0.3)",
              }}
            >
              📷
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -4 }}
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "#0A66C2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 22,
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(10, 102, 194, 0.3)",
              }}
            >
              💼
            </motion.a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          maxWidth: 1280,
          margin: "40px auto 0",
          paddingTop: 24,
          borderTop: "1px solid var(--glass-border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
          © {currentYear} Cloud Restaurants ME. {t.footer.rights}
        </p>
        <div style={{ display: "flex", gap: 24 }}>
          <a href="#" style={{ color: "var(--text-muted)", fontSize: "0.85rem", textDecoration: "none" }}>
            {t.footer.privacy}
          </a>
          <a href="#" style={{ color: "var(--text-muted)", fontSize: "0.85rem", textDecoration: "none" }}>
            {t.footer.terms}
          </a>
        </div>
      </div>
    </footer>
  );
}
