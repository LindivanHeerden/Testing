import Link from "next/link";

export const HERO_VARIANTS = {
  becoming: {
    eyebrow: "For au pairs",
    pre: "Your year.",
    pre2: "Your circle.",
    accent: "Your becoming.",
    sub: "Inner Circle is the quiet companion for your au pair year. Honest letters, real conversations, and the words you didn't know you needed.",
  },
  taken: {
    eyebrow: "For au pairs",
    pre: "A year abroad,",
    pre2: "",
    accent: "taken seriously.",
    sub: "Not a perky app. Not a forum. A patient, grown-up companion for the conversations no one else is having with you.",
  },
  notalone: {
    eyebrow: "For au pairs",
    pre: "You don't have",
    pre2: "to figure this out",
    accent: "alone.",
    sub: "Inner Circle helps you understand yourself, find the right words, and build a circle of au pairs who actually get it.",
  },
} as const;

export type HeroVariant = keyof typeof HERO_VARIANTS;

export function Hero({ variantKey = "becoming" }: { variantKey?: HeroVariant }) {
  const v = HERO_VARIANTS[variantKey] ?? HERO_VARIANTS.becoming;
  return (
    <header
      id="top"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "calc(40px * var(--density))",
        paddingBottom: "calc(48px * var(--density))",
      }}
    >
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        style={{
          position: "absolute",
          right: "clamp(-280px, -8vw, -100px)",
          top: "clamp(-120px, -4vw, -40px)",
          width: "clamp(360px, 50vw, 620px)",
          height: "auto",
          opacity: 0.55,
          pointerEvents: "none",
        }}
      >
        <circle cx="300" cy="300" r="80" fill="var(--accent-wash)" />
        <circle cx="300" cy="300" r="80" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
        <circle cx="300" cy="300" r="160" fill="none" stroke="var(--sage)" strokeWidth="1" strokeDasharray="2 6" opacity="0.7" />
        <circle cx="300" cy="300" r="240" fill="none" stroke="var(--ink-mute)" strokeWidth="0.8" strokeDasharray="1 7" opacity="0.55" />
        <circle cx="300" cy="300" r="320" fill="none" stroke="var(--ink-mute)" strokeWidth="0.8" strokeDasharray="1 9" opacity="0.35" />
      </svg>

      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "0 clamp(18px, 4vw, 36px)",
          position: "relative",
        }}
      >
        <div
          style={{
            fontFamily: "var(--sans)",
            fontSize: 12,
            fontWeight: 600,
            color: "var(--sage-deep)",
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            animation: "ic_fade 0.6s ease",
          }}
        >
          {v.eyebrow}
        </div>

        <h1
          style={{
            margin: "20px 0 0",
            fontFamily: "var(--serif)",
            fontWeight: 400,
            fontSize: "clamp(48px, 9.2vw, 128px)",
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
            color: "var(--ink)",
            maxWidth: "13ch",
            textWrap: "pretty" as const,
            animation: "ic_rise 0.7s cubic-bezier(.2,.7,.2,1)",
          }}
        >
          {v.pre}
          {v.pre2 ? (
            <>
              <br />
              {v.pre2}
            </>
          ) : null}
          <br />
          <span style={{ fontStyle: "italic", color: "var(--accent)" }}>{v.accent}</span>
        </h1>

        <p
          style={{
            margin: "calc(24px * var(--density)) 0 0",
            maxWidth: "46ch",
            fontFamily: "var(--sans)",
            fontSize: "clamp(15.5px, 1.8vw, 19px)",
            lineHeight: 1.55,
            color: "var(--ink-soft)",
            textWrap: "pretty" as const,
          }}
        >
          {v.sub}
        </p>

        <div
          style={{
            marginTop: "calc(28px * var(--density))",
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "center",
          }}
        >
          <Link
            href="/quiz"
            style={{
              padding: "16px 22px",
              borderRadius: 999,
              background: "var(--ink)",
              color: "var(--cream)",
              textDecoration: "none",
              fontFamily: "var(--sans)",
              fontSize: 15,
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              boxShadow: "0 10px 24px rgba(44,36,25,0.18)",
            }}
          >
            Take the quiz
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <a
            href="#concept"
            style={{
              padding: "15px 18px",
              borderRadius: 999,
              background: "transparent",
              color: "var(--ink)",
              border: "1px solid rgba(44,36,25,0.18)",
              textDecoration: "none",
              fontFamily: "var(--sans)",
              fontSize: 14.5,
              fontWeight: 500,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            What this is
          </a>
          <span
            style={{
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: 16,
              color: "var(--ink-mute)",
              marginLeft: 4,
            }}
          >
            — 15 questions · 6 minutes
          </span>
        </div>
      </div>
    </header>
  );
}
