/*
 * PAGE: Case Study
 * Design: Diagnostic Report Aesthetic
 * Layout: Asymmetric — narrow left label rail (22%) + wide content column (78%)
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
export default function CaseStudy() {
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
                marginBottom: "2rem",
                fontWeight: 700,
              }}
            >
              We removed a 100 year old assumption. Results went up.
            </h1>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              Every organization has an assumption so old nobody remembers where it came from.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              It's just policy. It's just how things work. Nobody questions it because questioning it feels risky — professionally, institutionally, personally.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              We questioned one. It was 100 years old. And removing it produced a 91% engagement rate in a population that every prior system had failed.
            </p>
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
              Here's what happened — and what it means for yours.
            </p>
          </div>
        </Reveal>

        {/* Divider */}
        <div style={{ borderTop: "1px solid #0d0d0d", margin: "4rem 0" }} />

        {/* The Diagnosis section */}
        <Reveal delay={100}>
          <div style={{ marginBottom: "6rem" }}>
            <h2
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "32px",
                lineHeight: 1.2,
                color: "#0d0d0d",
                marginBottom: "2rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              The Diagnosis
            </h2>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              The system required sobriety as a condition of accessing recovery support.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
                fontStyle: "italic",
              }}
            >
              Read that again.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              To get help with addiction, you first had to not have it.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              Nobody in the system had questioned this. It was just policy. It had always been policy. And it was quietly ensuring that the people who needed the system most could never get inside it.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
              }}
            >
              This wasn't a people problem. It was a design problem. And it had been running unquestioned for over 100 years.
            </p>
          </div>
        </Reveal>

        {/* Divider */}
        <div style={{ borderTop: "1px solid #0d0d0d", margin: "4rem 0" }} />

        {/* The Intervention section */}
        <Reveal delay={150}>
          <div style={{ marginBottom: "6rem" }}>
            <h2
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "32px",
                lineHeight: 1.2,
                color: "#0d0d0d",
                marginBottom: "2rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              The Intervention
            </h2>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              We removed the precondition entirely.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              In its place we built what we call a <strong>Trust-First architecture</strong> — a system where participation required nothing except showing up. No prerequisites. No performance. No mask.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              Entry points were designed to be low-barrier and immediately reinforcing. Participants could engage without risk before committing to anything deeper.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
              }}
            >
              The system stopped requiring people to prove they deserved to be there.
            </p>
          </div>
        </Reveal>

        {/* Divider */}
        <div style={{ borderTop: "1px solid #0d0d0d", margin: "4rem 0" }} />

        {/* The Evidence section */}
        <Reveal delay={200}>
          <div style={{ marginBottom: "6rem" }}>
            <h2
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "32px",
                lineHeight: 1.2,
                color: "#0d0d0d",
                marginBottom: "2rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              The Evidence
            </h2>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              The results surprised even us.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 700,
                marginBottom: "1.5rem",
              }}
            >
              91% full engagement. 94% intent to return. Statistically significant emotional lift across the cohort.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              In a population that typically sits at the bottom of an already modest industry benchmark, we hit the ceiling. Not because we pushed harder. Not because we added more programming or more oversight.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              Because we stopped requiring the mask.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
              }}
            >
              From there we redesigned the model into a 15-week residency to support sustained engagement and deeper integration. This phase introduced longitudinal measurement tools (EQ, BRS, MSPSS) to track how our intervention produced a growth in healing, not an absence of behavior.
            </p>
          </div>
        </Reveal>

        {/* Divider */}
        <div style={{ borderTop: "1px solid #0d0d0d", margin: "4rem 0" }} />

        {/* The Question section */}
        <Reveal delay={250}>
          <div style={{ marginBottom: "6rem" }}>
            <h2
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "32px",
                lineHeight: 1.2,
                color: "#0d0d0d",
                marginBottom: "2rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              The Question
            </h2>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              91% is what's possible when a system stops working against people.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              Every organization has a precondition somewhere. A requirement so normalized nobody thinks to question it. A gate that was built for one reason and is now quietly producing outcomes nobody intended.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "16px",
                lineHeight: 1.8,
                color: "#333",
                maxWidth: 700,
                fontWeight: 300,
              }}
            >
              What is your system producing and what are the assumptions underneath it?
            </p>
          </div>
        </Reveal>

        {/* CTA section */}
        <Reveal delay={300}>
          <div
            style={{
              backgroundColor: "#0d0d0d",
              color: "#ffffff",
              padding: "4rem",
              textAlign: "center",
              marginTop: "6rem",
            }}
          >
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
