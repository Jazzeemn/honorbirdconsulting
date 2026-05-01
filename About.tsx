/*
 * PAGE: About
 * Design: Diagnostic Report Aesthetic
 * Layout: Two-zone asymmetric — narrow left label rail (22%) + wide content column (78%)
 * Fonts: Bebas Neue (display) / IBM Plex Serif (body) / IBM Plex Mono (labels)
 * Palette: Pure black (#0d0d0d) / pure white (#ffffff)
 * Organization: Honor Bird Consulting
 * Principal: Daniel Shad
 */

import { useEffect, useRef } from "react";
import { Link } from "wouter";

// ─── Scroll reveal hook ──────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ─── Reveal wrapper component ────────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ─── Main page ───────────────────────────────────────────────────────────────
export default function About() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        color: "#0d0d0d",
        fontFamily: "'IBM Plex Serif', serif",
      }}
    >
      {/* ── HEADER ──────────────────────────────────────────────────────────── */}
      <header
        style={{
          borderBottom: "1px solid #0d0d0d",
          padding: "2rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link href="/">
          <span
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#0d0d0d",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            Honor Bird Consulting
          </span>
        </Link>
        <Link href="/">
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#0d0d0d",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            ← Back
          </span>
        </Link>
      </header>

      {/* ── MAIN CONTENT ────────────────────────────────────────────────────── */}
      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "4rem 2rem" }}>
        {/* Hero section */}
        <Reveal delay={0}>
          <div style={{ marginBottom: "6rem" }}>
            <h1
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(48px, 6vw, 72px)",
                lineHeight: 1.1,
                color: "#0d0d0d",
                marginBottom: "1.5rem",
                fontWeight: 700,
              }}
            >
              About Daniel
            </h1>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
              }}
            >
              Daniel Shad brings two decades of experience redesigning systems around human behavior, trust, and real-world conditions. His work integrates organizational development, human‑centered design, systems ethics, and behavioral psychology to restore structural coherence in institutions.
              <br />
              <br />
              He operates from the premise that most organizational failures are failures of design, not failures of people.
            </p>
          </div>
        </Reveal>

        {/* Two-column bio section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", marginBottom: "6rem" }}>
          {/* Left column */}
          <Reveal delay={100}>
            <div>
              <h2
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "24px",
                  lineHeight: 1.2,
                  color: "#0d0d0d",
                  marginBottom: "1.5rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Education
              </h2>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.8,
                  color: "#333",
                  fontWeight: 300,
                  marginBottom: "0.5rem",
                }}
              >
                <strong>Master of Public Administration</strong>
                <br />
                NYU Wagner School of Public Service
              </p>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.8,
                  color: "#333",
                  fontWeight: 300,
                  marginBottom: "0.5rem",
                }}
              >
                <strong>B.A. Psychology & Social Behavior</strong>
                <br />
                University of California, Irvine
              </p>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.8,
                  color: "#333",
                  fontWeight: 300,
                  marginBottom: "0.5rem",
                }}
              >
                <strong>B.A. Criminology, Law & Society</strong>
                <br />
                University of California, Irvine
              </p>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.8,
                  color: "#333",
                  fontWeight: 300,
                }}
              >
                <strong>ABA Approved Paralegal Certification</strong>
                <br />
                University of California, Irvine
              </p>
            </div>
          </Reveal>

          {/* Right column */}
          <Reveal delay={150}>
            <div>
              <h2
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "24px",
                  lineHeight: 1.2,
                  color: "#0d0d0d",
                  marginBottom: "1.5rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Experience
              </h2>
              <ul
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.8,
                  color: "#333",
                  fontWeight: 300,
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                }}
              >
                <li style={{ marginBottom: "0.75rem" }}>
                  <strong>National Center for Transgender Equality (NCTE)</strong>
                </li>
                <li style={{ marginBottom: "0.75rem" }}>
                  <strong>American Civil Liberties Union (ACLU)</strong>
                </li>
                <li style={{ marginBottom: "0.75rem" }}>
                  <strong>NYC Pride</strong>
                </li>
                <li style={{ marginBottom: "0.75rem" }}>
                  <strong>Equality California (EQCA)</strong>
                </li>
                <li>
                  <strong>A Beautiful You</strong>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Featured Client section */}
        <Reveal delay={175}>
          <div style={{ marginBottom: "6rem" }}>
            <h2
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "24px",
                lineHeight: 1.2,
                color: "#0d0d0d",
                marginBottom: "1.5rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Featured Client
            </h2>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "15px",
                lineHeight: 1.8,
                color: "#333",
                fontWeight: 300,
              }}
            >
              <strong>New York Academy of Medicine</strong>
            </p>
          </div>
        </Reveal>

        {/* Philosophy section */}
        <Reveal delay={200}>
          <div style={{ marginBottom: "6rem", borderTop: "1px solid #0d0d0d", paddingTop: "3rem" }}>
            <h2
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "28px",
                lineHeight: 1.2,
                color: "#0d0d0d",
                marginBottom: "2rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Philosophy
            </h2>
            <div style={{ maxWidth: 800 }}>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "16px",
                  lineHeight: 1.9,
                  color: "#333",
                  fontWeight: 300,
                  marginBottom: "1.5rem",
                }}
              >
                Daniel believes that most organizational problems aren't people problems—they're design problems. When systems require people to perform a version of themselves that isn't true to their nature, disengagement, turnover, and failure are inevitable.
              </p>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "16px",
                  lineHeight: 1.9,
                  color: "#333",
                  fontWeight: 300,
                  marginBottom: "1.5rem",
                }}
              >
                His approach is grounded in behavioral observation, not assumptions. He looks for the gap between what a system says it values and what it actually requires. Then he redesigns it so people can show up as themselves—and watch what becomes possible.
              </p>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "16px",
                  lineHeight: 1.9,
                  color: "#333",
                  fontWeight: 300,
                  fontStyle: "italic",
                }}
              >
                "When people can't be real, they disengage. Not because they don't care, but because the system made caring too costly."
              </p>
            </div>
          </div>
        </Reveal>

        {/* CTA section */}
        <Reveal delay={250}>
          <div
            style={{
              backgroundColor: "#0d0d0d",
              color: "#ffffff",
              padding: "4rem",
              textAlign: "center",
              marginTop: "6rem",
            }}
          >
            <h2
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                lineHeight: 1.2,
                marginBottom: "1.5rem",
                fontWeight: 700,
              }}
            >
              Ready to Explore What's Possible?
            </h2>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#ccc",
                marginBottom: "2rem",
                maxWidth: 600,
                margin: "0 auto 2rem",
              }}
            >
              Let's have a conversation about what's actually happening in your organization and what could be different.
            </p>
            <button
              onClick={() => {
                alert("Booking link coming soon");
              }}
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#ffffff",
                backgroundColor: "transparent",
                border: "2px solid #ffffff",
                padding: "1rem 2rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#ffffff";
                e.currentTarget.style.color = "#0d0d0d";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#ffffff";
              }}
            >
              Schedule Our First Conversation
            </button>
          </div>
        </Reveal>
      </main>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid #0d0d0d",
          padding: "2rem",
          textAlign: "center",
          marginTop: "4rem",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "12px",
            fontWeight: 500,
            letterSpacing: "0.08em",
            color: "#666",
            margin: 0,
          }}
        >
          © 2026 Honor Bird Consulting
        </p>
      </footer>
    </div>
  );
}
