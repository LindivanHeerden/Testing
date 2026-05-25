import Link from "next/link";

export function QuizCTA() {
  return (
    <section
      id="quiz"
      style={{
        padding: "calc(40px * var(--density)) 0 calc(96px * var(--density))",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "0 clamp(18px, 4vw, 36px)",
        }}
      >
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "clamp(24px, 3vw, 36px)",
            background: "var(--ink)",
            color: "var(--cream)",
            padding: "clamp(36px, 6vw, 80px) clamp(24px, 5vw, 64px)",
          }}
        >
          <svg
            aria-hidden
            viewBox="0 0 600 600"
            style={{
              position: "absolute",
              right: -180,
              bottom: -200,
              width: 560,
              height: 560,
              opacity: 0.5,
              pointerEvents: "none",
            }}
          >
            <circle cx="300" cy="300" r="60" fill="var(--accent)" />
            <circle cx="300" cy="300" r="60" fill="none" stroke="var(--accent)" strokeWidth="1" />
            <circle cx="300" cy="300" r="130" fill="none" stroke="var(--cream)" strokeWidth="1" strokeDasharray="2 8" opacity="0.4" />
            <circle cx="300" cy="300" r="210" fill="none" stroke="var(--cream)" strokeWidth="1" strokeDasharray="1 10" opacity="0.3" />
            <circle cx="300" cy="300" r="290" fill="none" stroke="var(--cream)" strokeWidth="1" strokeDasharray="1 12" opacity="0.18" />
          </svg>

          <div style={{ position: "relative", maxWidth: "20ch" }}>
            <div
              style={{
                fontFamily: "var(--sans)",
                fontSize: 12,
                fontWeight: 600,
                color: "var(--accent)",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
              }}
            >
              Start here
            </div>
            <h2
              style={{
                margin: "18px 0 0",
                fontFamily: "var(--serif)",
                fontWeight: 400,
                fontSize: "clamp(40px, 6.4vw, 84px)",
                lineHeight: 0.98,
                letterSpacing: "-0.02em",
                textWrap: "balance" as const,
              }}
            >
              What kind of{" "}
              <span style={{ fontStyle: "italic", color: "var(--accent)" }}>au pair</span> are you?
            </h2>
            <p
              style={{
                margin: "20px 0 0",
                maxWidth: "40ch",
                fontFamily: "var(--sans)",
                fontSize: "clamp(15px, 1.6vw, 17.5px)",
                lineHeight: 1.55,
                color: "rgba(247,241,232,0.78)",
                textWrap: "pretty" as const,
              }}
            >
              Fifteen questions drawn from real au pair situations — host families, lonely Saturdays, the conversations you avoid. Be honest. Only you see this.
            </p>

            <div
              style={{
                marginTop: 28,
                display: "flex",
                flexWrap: "wrap",
                gap: 14,
                alignItems: "center",
              }}
            >
              <Link
                href="/quiz"
                style={{
                  padding: "17px 24px",
                  borderRadius: 999,
                  background: "var(--cream)",
                  color: "var(--ink)",
                  textDecoration: "none",
                  fontFamily: "var(--sans)",
                  fontSize: 15,
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
                }}
              >
                Start the quiz
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>

              <div
                style={{
                  display: "flex",
                  gap: 22,
                  alignItems: "center",
                  color: "rgba(247,241,232,0.7)",
                  fontFamily: "var(--sans)",
                  fontSize: 13,
                }}
              >
                <MetaStat label="15" sub="questions" />
                <MetaStat label="~6" sub="minutes" />
                <MetaStat label="7" sub="types" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetaStat({ label, sub }: { label: string; sub: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <span style={{ fontFamily: "var(--serif)", fontSize: 24, color: "var(--cream)", lineHeight: 1 }}>
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--sans)",
          fontSize: 10.5,
          letterSpacing: "0.8px",
          textTransform: "uppercase",
          marginTop: 4,
          color: "rgba(247,241,232,0.55)",
        }}
      >
        {sub}
      </span>
    </div>
  );
}
