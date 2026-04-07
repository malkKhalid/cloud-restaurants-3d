"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";

export default function ContactSection() {
  const { t } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Name: ${formData.name}%0AEmail: ${formData.email}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/971586024030?text=${whatsappMessage}`, "_blank");
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: "100px 24px",
        background: "var(--bg-secondary)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <h2 className="section-title" style={{ textAlign: "center" }}>
            {t.contact.title}
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: 48,
          }}
        >
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {/* Address */}
              <div className="glass" style={{ padding: 24, display: "flex", alignItems: "flex-start", gap: 16 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(255,107,0,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    flexShrink: 0,
                  }}
                >
                  📍
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, marginBottom: 4, color: "var(--text-primary)" }}>Location</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    {t.contact.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="glass" style={{ padding: 24, display: "flex", alignItems: "flex-start", gap: 16 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(37,211,102,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    flexShrink: 0,
                  }}
                >
                  📞
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, marginBottom: 4, color: "var(--text-primary)" }}>WhatsApp / Phone</h4>
                  <a
                    href="https://wa.me/971586024030"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--color-primary)", textDecoration: "none", fontWeight: 500 }}
                  >
                    {t.contact.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="glass" style={{ padding: 24, display: "flex", alignItems: "flex-start", gap: 16 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(255,107,0,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    flexShrink: 0,
                  }}
                >
                  ✉️
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, marginBottom: 4, color: "var(--text-primary)" }}>Email</h4>
                  <a
                    href={`mailto:${t.contact.email}`}
                    style={{ color: "var(--color-primary)", textDecoration: "none", fontWeight: 500 }}
                  >
                    {t.contact.email}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="glass" style={{ padding: 24, display: "flex", alignItems: "flex-start", gap: 16 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(255,107,0,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    flexShrink: 0,
                  }}
                >
                  🕐
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, marginBottom: 4, color: "var(--text-primary)" }}>Hours</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>{t.contact.hours}</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div
              className="glass"
              style={{
                marginTop: 24,
                padding: 4,
                overflow: "hidden",
                borderRadius: "var(--radius-lg)",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.5!2d55.132!3d25.077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDA0JzM3LjIiTiA1NcKwMDcnNTUuMiJF!5e0!3m2!1sen!2sae!4v1"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: "var(--radius-md)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cloud Restaurants Location"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="glass" style={{ padding: 40 }}>
              <h3
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  marginBottom: 8,
                  color: "var(--text-primary)",
                }}
              >
                {t.contact.form.partnershipTitle}
              </h3>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--text-secondary)",
                  marginBottom: 32,
                  lineHeight: 1.6,
                }}
              >
                {t.contact.subtitle}
              </p>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      marginBottom: 8,
                      color: "var(--text-secondary)",
                    }}
                  >
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 18px",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--glass-border)",
                      background: "var(--glass-bg)",
                      color: "var(--text-primary)",
                      fontSize: "0.95rem",
                      outline: "none",
                      transition: "border-color var(--transition-fast)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--color-primary)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--glass-border)")}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      marginBottom: 8,
                      color: "var(--text-secondary)",
                    }}
                  >
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 18px",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--glass-border)",
                      background: "var(--glass-bg)",
                      color: "var(--text-primary)",
                      fontSize: "0.95rem",
                      outline: "none",
                      transition: "border-color var(--transition-fast)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--color-primary)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--glass-border)")}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      marginBottom: 8,
                      color: "var(--text-secondary)",
                    }}
                  >
                    {t.contact.form.message}
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 18px",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--glass-border)",
                      background: "var(--glass-bg)",
                      color: "var(--text-primary)",
                      fontSize: "0.95rem",
                      outline: "none",
                      resize: "vertical",
                      fontFamily: "inherit",
                      transition: "border-color var(--transition-fast)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--color-primary)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--glass-border)")}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    padding: "16px",
                    fontSize: "1rem",
                    marginTop: 8,
                  }}
                >
                  {t.contact.form.send}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
