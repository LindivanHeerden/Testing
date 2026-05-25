"use client";

import Link from "next/link";

export function Nav() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        backdropFilter: "saturate(140%) blur(10px)",
        WebkitBackdropFilter: "saturate(140%) blur(10px)",
        background: "rgba(247,241,232,0.78)",
        borderBottom: "1px solid rgba(44,36,25,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "14px clamp(18px, 4vw, 36px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            color: "var(--ink)",
            fontFamily: "var(--serif)",
            fontStyle: "italic",
            fontSize: "clamp(20px, 2.2vw, 24px)",
          }}
        >
          <span
            aria-hidden
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "var(--accent)",
              display: "inline-block",
              boxShadow: "0 0 0 4px var(--accent-wash)",
            }}
          />
          Inner Circle
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <a
            href="#concept"
            className="ic-nav-link"
            style={{
              display: "none",
              textDecoration: "none",
              color: "var(--ink-soft)",
              fontFamily: "var(--sans)",
              fontSize: 13.5,
              fontWeight: 500,
              padding: "8px 10px",
              borderRadius: 999,
            }}
          >
            The idea
          </a>
          <Link
            href="/quiz"
            style={{
              textDecoration: "none",
              padding: "10px 16px",
              borderRadius: 999,
              background: "var(--ink)",
              color: "var(--cream)",
              fontFamily: "var(--sans)",
              fontSize: 13.5,
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 6px 14px rgba(44,36,25,0.14)",
            }}
          >
            Take the quiz
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
      <style>{`
        @media (min-width: 720px) {
          .ic-nav-link { display: inline-flex !important; }
        }
      `}</style>
    </nav>
  );
}
