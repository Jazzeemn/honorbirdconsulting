/*
 * PAGE: Home
 * Design: Diagnostic Report Aesthetic
 * Layout: Two-zone asymmetric — narrow left label rail (22%) + wide content column (78%)
 * Fonts: Bebas Neue (display) / IBM Plex Serif (body) / IBM Plex Mono (labels)
 * Palette: Pure black (#0d0d0d) / pure white (#ffffff)
 * Organization: Honor Bird Consulting
 * Principal: Daniel Shad
 */

import { useEffect, useRef } from "react";
import { Link } from "wouter";

const BIRD_MARK = "/manus-storage/bird-mark_fa80444e.png";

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

// ─── Diagnostic two-column row ───────────────────────────────────────────────
function DiagRow({
  label,
  number,
  children,
  delay = 0,
}: {
  label: string;
  number: string;
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      <div className="flex flex-col md:flex-row">
        {/* Left rail */}
        <div className="md:w-[22%] flex md:flex-col gap-3 md:gap-2 items-start pt-1 mb-4 md:mb-0 md:pr-8">
          <span className="diag-number">{number}</span>
          <span className="rail-label">{label}</span>
        </div>
        {/* Right content */}
        <div className="md:w-[78%] md:border-l border-[#0d0d0d]/20 md:pl-10">
          {children}
        </div>
      </div>
    </div>
  );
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

// ─── Section header ──────────────────────────────────────────────────────────
function SectionHeader({ label }: { label: string }) {
  return (
    <div className="mb-16">
      <p className="label-mono mb-2">{label}</p>
      <hr className="rule-thin w-full" />
    </div>
  );
}

// ─── Main page ───────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#0d0d0d]">

      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#0d0d0d]/10">
        <div className="container flex items-center justify-between h-14">
          <span
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "18px",
              letterSpacing: "0.08em",
              color: "#0d0d0d",
              fontWeight: 600,
            }}
          >
            Honor Bird Consulting
          </span>
          <div className="flex items-center gap-6">
            <Link href="/case-study">
              <span className="label-mono text-[10px] text-[#0d0d0d] hover:opacity-50 transition-opacity cursor-pointer">
                Case Study
              </span>
            </Link>
            <Link href="/about">
              <span className="label-mono text-[10px] text-[#0d0d0d] hover:opacity-50 transition-opacity cursor-pointer">
                About
              </span>
            </Link>
            <a
              href="#conversation"
              className="label-mono text-[10px] text-[#0d0d0d] hover:opacity-50 transition-opacity"
            >
              Schedule a Conversation →
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="py-24 border-b border-[#0d0d0d]/10">
        <div className="container">
          <Reveal className="flex flex-col md:relative md:block">
            {/* Bird mark — stacks above on mobile, positioned offset right on desktop */}
            <div className="flex justify-center md:absolute md:-top-8 md:right-0 md:right-12 w-full md:w-auto mb-8 md:mb-0">
              <div className="w-40 h-40 md:w-80 md:h-80 flex-shrink-0">
                <img
                  src={BIRD_MARK}
                  alt="Honor Bird mark"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            {/* Hero text — headline with generous whitespace for bird on desktop */}
            <div className="md:w-[65%] pr-4">
              <h1
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(40px, 7vw, 96px)",
                  lineHeight: 1.05,
                  letterSpacing: "0.01em",
                  color: "#0d0d0d",
                  marginBottom: "1.5rem",
                }}
              >
                Your system isn't broken.
              </h1>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "clamp(18px, 2.5vw, 28px)",
                  lineHeight: 1.3,
                  fontStyle: "italic",
                  fontWeight: 300,
                  color: "#0d0d0d",
                }}
              >
                It's just built on false assumptions.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── OPENING STATEMENT ───────────────────────────────────────────── */}
      <section className="py-20 border-b border-[#0d0d0d]/10">
        <div className="container">
          <Reveal className="md:ml-[22%] md:pl-10 md:border-l border-[#0d0d0d]/20">
            <div className="max-w-[640px]">
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "clamp(18px, 2.2vw, 24px)",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  color: "#0d0d0d",
                  marginBottom: "1.5rem",
                }}
              >
                You already know something is wrong. I'm not here to tell you what it is — you probably already know. I'm here to make it safe enough to say out loud, and then build something that actually works once we do.
              </p>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "17px",
                  lineHeight: 1.8,
                  fontWeight: 300,
                  color: "#555",
                }}
              >
                The first thing I look for when I walk into an organization is simple: are people showing up as themselves, or are they wearing masks? Because the gap between those two things is where every breakdown lives.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── WHERE WE WORK ───────────────────────────────────────────────── */}
      <section className="py-20 border-b border-[#0d0d0d]/10">
        <div className="container">
          <SectionHeader label="Where We Work" />
          <Reveal className="md:ml-[22%] md:pl-10 md:border-l border-[#0d0d0d]/20">
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "17px",
                lineHeight: 1.8,
                fontWeight: 300,
                color: "#333",
                marginBottom: "2rem",
              }}
            >
              We support organizations experiencing breakdowns in:
            </p>
            <div className="flex flex-col gap-4 max-w-[560px]">
              {[
                "Trust and engagement",
                "Retention and participation",
                "Service adoption and usability",
                "Cross-functional alignment",
                "Program or product failure in real-world conditions",
                "Teams scaling faster than their systems can hold",
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: "10px",
                      color: "#bbb",
                      letterSpacing: "0.08em",
                      marginTop: "0.25rem",
                    }}
                  >
                    •
                  </span>
                  <p
                    style={{
                      fontFamily: "'IBM Plex Serif', serif",
                      fontSize: "16px",
                      lineHeight: 1.7,
                      fontWeight: 300,
                      color: "#333",
                    }}
                  >
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── THE PROBLEM ─────────────────────────────────────────────────── */}
      <section className="py-20 border-b border-[#0d0d0d]/10">
        <div className="container">
          <Reveal className="md:ml-[22%] md:pl-10 md:border-l border-[#0d0d0d]/20">
            <div className="max-w-[640px]">
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "17px",
                  lineHeight: 1.8,
                  fontWeight: 300,
                  color: "#333",
                  marginBottom: "1.5rem",
                }}
              >
                Most consultants will tell you your system needs optimization. But you can't optimize anything that is conceptually detached from reality.
              </p>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "17px",
                  lineHeight: 1.8,
                  fontWeight: 300,
                  color: "#333",
                  marginBottom: "1.5rem",
                }}
              >
                Engagement problems, retention problems, adoption failures, trust erosion — almost all of it traces back to systems that consciously or not, require people to perform a version of themselves that is not true to their nature.
              </p>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "17px",
                  lineHeight: 1.8,
                  fontStyle: "italic",
                  fontWeight: 300,
                  color: "#666",
                }}
              >
                When people can't be real, they disengage. Not because they don't care, but because the system made caring too costly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CASE STUDY TEASER ───────────────────────────────────────────── */}
      <section className="py-20 border-b border-[#0d0d0d]/10">
        <div className="container">
          <Reveal>
            <div className="flex flex-col md:flex-row">
              <div className="md:w-[22%] mb-6 md:mb-0 md:pr-8">
                <span className="rail-label">Proof of Concept</span>
              </div>
              <div className="md:w-[78%] md:border-l border-[#0d0d0d]/20 md:pl-10">
                <h2
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(28px, 3.5vw, 48px)",
                    lineHeight: 1,
                    color: "#0d0d0d",
                    marginBottom: "1rem",
                  }}
                >
                  We removed a 100 year old assumption. Results went up.
                </h2>
                <p
                  style={{
                    fontFamily: "'IBM Plex Serif', serif",
                    fontSize: "17px",
                    lineHeight: 1.8,
                    fontWeight: 300,
                    color: "#333",
                    marginBottom: "1.5rem",
                    maxWidth: 560,
                  }}
                >
                  Every organization has an assumption so old nobody remembers where it came from. It's just policy. It's just how things work. We questioned one. It was 100 years old. And removing it produced a 91% engagement rate in a population that every prior system had failed.
                </p>
                <Link href="/case-study">
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: "11px",
                      fontWeight: 500,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#0d0d0d",
                      textDecoration: "none",
                      borderBottom: "1px solid #0d0d0d",
                      paddingBottom: "2px",
                      display: "inline-block",
                      transition: "opacity 0.2s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    Read the Full Story →
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── HOW THIS WORKS ──────────────────────────────────────────────── */}
      <section className="py-20 border-b border-[#0d0d0d]/10">
        <div className="container">
          <SectionHeader label="How This Works" />
          <Reveal className="md:ml-[22%] md:pl-10 md:border-l border-[#0d0d0d]/20 mb-16">
            <p
              style={{
                fontFamily: "'IBM Plex Serif', serif",
                fontSize: "17px",
                lineHeight: 1.8,
                fontWeight: 300,
                color: "#333",
                maxWidth: 560,
              }}
            >
              Here's the thing about organizational problems: the one you think you have is rarely the one you actually have. The real problem is usually older, more uncomfortable, and closer to the top than anyone wants to admit. My job is to find it, name it, and build something that fixes it, even when that's not the conversation anyone was expecting to have.
            </p>
          </Reveal>

          <div className="flex flex-col gap-16">

            <DiagRow label="Phase" number="01" delay={0}>
              <h3
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(24px, 3vw, 38px)",
                  lineHeight: 1,
                  color: "#0d0d0d",
                  marginBottom: "1rem",
                }}
              >
                Diagnosis
              </h3>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  color: "#666",
                  marginBottom: "1rem",
                }}
              >
                Figure out what's actually going on
              </p>
              <div className="flex flex-col gap-3 max-w-[520px]">
                {[
                  "User journey mapping (customer / client / community)",
                  "Employee experience mapping (how work actually gets done)",
                  "Service blueprinting (how systems behave end-to-end)",
                  "Friction + breakdown identification",
                ].map((item, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: "'IBM Plex Serif', serif",
                      fontSize: "15px",
                      lineHeight: 1.6,
                      fontWeight: 300,
                      color: "#333",
                    }}
                  >
                    • {item}
                  </p>
                ))}
              </div>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  color: "#666",
                  marginTop: "1.5rem",
                }}
              >
                Before anything changes, we need to understand what's really happening. Not the official boardroom version, the real one.
              </p>
            </DiagRow>

            <hr className="rule-thin" />

            <DiagRow label="Phase" number="02" delay={100}>
              <h3
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(24px, 3vw, 38px)",
                  lineHeight: 1,
                  color: "#0d0d0d",
                  marginBottom: "1rem",
                }}
              >
                Co-Design
              </h3>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  color: "#666",
                  marginBottom: "1rem",
                }}
              >
                Build the solution with the people who have to live in it
              </p>
              <div className="flex flex-col gap-3 max-w-[520px]">
                {[
                  "Stakeholder workshops (staff, leadership, community members, users)",
                  "Co-creation sessions",
                  "Alignment facilitation across roles that don't usually talk",
                  "Prioritization of solutions based on lived experience",
                ].map((item, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: "'IBM Plex Serif', serif",
                      fontSize: "15px",
                      lineHeight: 1.6,
                      fontWeight: 300,
                      color: "#333",
                    }}
                  >
                    • {item}
                  </p>
                ))}
              </div>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  color: "#666",
                  marginTop: "1.5rem",
                }}
              >
                Once we know what the real problem is, we don't go away and come back with answers. We build them together.
              </p>
            </DiagRow>

            <hr className="rule-thin" />

            <DiagRow label="Phase" number="03" delay={200}>
              <h3
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(24px, 3vw, 38px)",
                  lineHeight: 1,
                  color: "#0d0d0d",
                  marginBottom: "1rem",
                }}
              >
                Prototyping
              </h3>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  color: "#666",
                  marginBottom: "1rem",
                }}
              >
                Test before you commit
              </p>
              <div className="flex flex-col gap-3 max-w-[520px]">
                {[
                  "Lightweight prototypes of services, workflows, programs",
                  "Pilot testing with real users/staff",
                  "Feedback loops that aren't performative",
                  "Iteration cycles based on behavior, not opinions",
                ].map((item, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: "'IBM Plex Serif', serif",
                      fontSize: "15px",
                      lineHeight: 1.6,
                      fontWeight: 300,
                      color: "#333",
                    }}
                  >
                    • {item}
                  </p>
                ))}
              </div>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  color: "#666",
                  marginTop: "1.5rem",
                }}
              >
                Good ideas fail when organizations scale them before they're ready. We test it. Lightweight. Fast. With real people in real conditions.
              </p>
            </DiagRow>

            <hr className="rule-thin" />

            <DiagRow label="Phase" number="04" delay={300}>
              <h3
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(24px, 3vw, 38px)",
                  lineHeight: 1,
                  color: "#0d0d0d",
                  marginBottom: "1rem",
                }}
              >
                Implementation
              </h3>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  color: "#666",
                  marginBottom: "1rem",
                }}
              >
                Make it stick
              </p>
              <div className="flex flex-col gap-3 max-w-[520px]">
                {[
                  "Translating insights into operational systems",
                  "Workflow redesign",
                  "Internal rollout planning",
                  "Training + adoption support (lightweight, not corporate-heavy)",
                ].map((item, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: "'IBM Plex Serif', serif",
                      fontSize: "15px",
                      lineHeight: 1.6,
                      fontWeight: 300,
                      color: "#333",
                    }}
                  >
                    • {item}
                  </p>
                ))}
              </div>
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  color: "#666",
                  marginTop: "1.5rem",
                }}
              >
                This is where most consulting engagements fall apart. We stay through the integration, make sure the change survives contact with reality.
              </p>
            </DiagRow>

          </div>
        </div>
      </section>

      {/* ── NOT SURE WHERE YOU ARE ─────────────────────────────────────── */}
      <section className="py-20 border-b border-[#0d0d0d]/10">
        <div className="container">
          <Reveal className="md:ml-[22%] md:pl-10 md:border-l border-[#0d0d0d]/20">
            <div className="max-w-[640px]">
              <p
                style={{
                  fontFamily: "'IBM Plex Serif', serif",
                  fontSize: "17px",
                  lineHeight: 1.8,
                  fontWeight: 300,
                  color: "#333",
                }}
              >
                Most clients come in thinking they need one thing and leave having solved something else entirely. If you're not sure what you need, that's fine. That's what the first conversation is for.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA — INVERTED ──────────────────────────────────────────────── */}
      <section id="conversation" className="section-inverted py-28">
        <div className="container">
          <Reveal>
            <div className="flex flex-col md:flex-row">
              <div className="md:w-[22%] mb-6 md:mb-0 md:pr-8">
                <span
                  className="label-mono"
                  style={{ color: "oklch(0.42 0 0)" }}
                >
                  First Conversation
                </span>
              </div>
              <div className="md:w-[78%] md:pl-10">
                <h2
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(40px, 6vw, 80px)",
                    lineHeight: 0.95,
                    letterSpacing: "0.01em",
                    color: "#ffffff",
                    marginBottom: "1.5rem",
                  }}
                >
                  Ready to have that conversation?
                </h2>
                <p
                  className="mb-10 max-w-[480px]"
                  style={{
                    fontFamily: "'IBM Plex Serif', serif",
                    fontSize: "17px",
                    lineHeight: 1.8,
                    fontWeight: 300,
                    color: "oklch(0.68 0 0)",
                  }}
                >
                  My job is to find that gap, name it, and redesign the system so it doesn't require the mask anymore.
                </p>
                <button
                  className="cta-btn"
                  onClick={() => {
                    // Placeholder for booking link
                    alert("Booking link coming soon");
                  }}
                >
                  <span>Schedule Our First Conversation</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="py-10 border-t border-[#0d0d0d]/10">
        <div className="container flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "16px",
              letterSpacing: "0.08em",
              color: "#0d0d0d",
              fontWeight: 600,
            }}
          >
            Honor Bird Consulting
          </span>
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#bbb",
            }}
          >
            Daniel Shad, Principal Consultant
          </p>
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.08em",
              color: "#bbb",
            }}
          >
            © {new Date().getFullYear()} Honor Bird Consulting
          </p>
        </div>
      </footer>

    </div>
  );
}
