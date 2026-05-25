"use client";

import { useState, type ReactNode } from "react";
import { TYPES, type TypeCode } from "@/lib/quiz-content";

type IconKey = "strength" | "watch" | "challenge" | "try";

const ICONS: Record<IconKey, ReactNode> = {
  strength: <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />,
  watch: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4M12 16h.01" />
    </>
  ),
  challenge: <path d="M5 4l4 8-4 8M9 4h10l-3 8 3 8H9" />,
  try: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1" />,
};

export function WebResult({
  type,
  name,
  email,
  onRestart,
}: {
  type: TypeCode;
  name: string;
  email: string;
  onRestart: () => void;
}) {
  const t = TYPES[type];
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const shareData = {
      title: "Inner Circle",
      text: `I'm ${t.shortLabel} — take the au pair personality quiz on Inner Circle.`,
      url,
    };
    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      /* fall through */
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this link:", url);
    }
  }

  const words = t.shortLabel.split(" ");

  return (
    <div>
      <div
        style={{
          background: "var(--sage-wash)",
          borderBottom: "1px solid rgba(122,139,108,0.25)",
        }}
      >
        <div
          style={{
            maxWidth: 880,
            margin: "0 auto",
            padding: "14px clamp(18px, 4vw, 32px)",
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: "var(--sans)",
            fontSize: 14,
            color: "var(--sage-deep)",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7" />
          </svg>
          <div>
            <strong style={{ fontWeight: 600 }}>You&apos;re on the waitlist.</strong>{" "}
            <span style={{ color: "var(--ink-soft)" }}>
              We&apos;ll send your profile to{" "}
              <em style={{ fontStyle: "italic", color: "var(--ink)" }}>{email || "you"}</em> shortly.
            </span>
          </div>
        </div>
      </div>

      <div style={{ background: `linear-gradient(180deg, ${t.wash} 0%, var(--cream) 60%)` }}>
        <div
          style={{
            maxWidth: 880,
            margin: "0 auto",
            padding: "clamp(40px, 7vw, 80px) clamp(18px, 4vw, 32px) clamp(40px, 5vw, 64px)",
          }}
        >
          <div
            style={{
              fontFamily: "var(--sans)",
              fontSize: 11.5,
              fontWeight: 600,
              color: t.deep,
              letterSpacing: "2.5px",
              textTransform: "uppercase",
            }}
          >
            {name ? `${name}, your type is…` : "Your type is…"}
          </div>

          <h1
            style={{
              margin: "14px 0 0",
              fontFamily: "var(--serif)",
              fontWeight: 400,
              fontSize: "clamp(48px, 9vw, 120px)",
              lineHeight: 0.95,
              letterSpacing: "-0.025em",
              color: "var(--ink)",
              textWrap: "pretty" as const,
              animation: "ic_rise 0.7s cubic-bezier(.2,.7,.2,1)",
            }}
          >
            {words.map((word, i) => {
              const isLast = i === words.length - 1;
              return (
                <span key={i}>
                  {isLast ? (
                    <span style={{ fontStyle: "italic", color: t.color }}>{word}</span>
                  ) : (
                    <>{word} </>
                  )}
                </span>
              );
            })}
          </h1>

          <p
            style={{
              margin: "20px 0 0",
              maxWidth: "40ch",
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: "clamp(20px, 2.6vw, 28px)",
              lineHeight: 1.25,
              color: "var(--ink-soft)",
              textWrap: "pretty" as const,
            }}
          >
            {t.headline}
          </p>

          <p
            style={{
              margin: "28px 0 0",
              maxWidth: "64ch",
              fontFamily: "var(--sans)",
              fontSize: "clamp(15.5px, 1.7vw, 18px)",
              lineHeight: 1.6,
              color: "var(--ink)",
              textWrap: "pretty" as const,
            }}
          >
            {t.description}
          </p>

          <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: 8 }}>
            {t.traits.map((trait) => (
              <span
                key={trait}
                style={{
                  padding: "7px 14px",
                  borderRadius: 999,
                  background: "var(--paper)",
                  border: `1px solid ${t.soft}`,
                  fontFamily: "var(--sans)",
                  fontSize: 13,
                  color: "var(--ink)",
                }}
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: 880,
          margin: "0 auto",
          padding: "clamp(36px, 5vw, 56px) clamp(18px, 4vw, 32px) 40px",
          display: "grid",
          gap: "clamp(12px, 1.6vw, 18px)",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
        }}
      >
        <Insight icon="strength" label="Your strength" body={t.strength} color="var(--sage)" deep="var(--sage-deep)" wash="var(--sage-wash)" />
        <Insight icon="watch" label="Watch out for" body={t.watchOut} color={t.color} deep={t.deep} wash={t.wash} />
        <Insight icon="challenge" label="Your challenge" body={t.challenge} color="var(--gold)" deep="#9A7B30" wash="#F4ECD8" />
        <Insight icon="try" label="Try this week" body={t.tryThis} color="var(--coral)" deep="var(--coral-deep)" wash="var(--coral-wash)" />
      </div>

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "20px clamp(18px, 4vw, 32px) 80px" }}>
        <div
          style={{
            padding: "clamp(24px, 4vw, 40px)",
            borderRadius: 22,
            background: "var(--paper)",
            border: "1px solid rgba(44,36,25,0.08)",
          }}
        >
          <div
            style={{
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: "clamp(22px, 2.8vw, 30px)",
              lineHeight: 1.25,
              color: "var(--ink)",
              textWrap: "pretty" as const,
              maxWidth: "40ch",
            }}
          >
            Thank you for being honest with us.
          </div>
          <p
            style={{
              margin: "14px 0 0",
              maxWidth: "54ch",
              fontFamily: "var(--sans)",
              fontSize: 15,
              lineHeight: 1.6,
              color: "var(--ink-soft)",
              textWrap: "pretty" as const,
            }}
          >
            Inner Circle is being built quietly, with care. When it&apos;s ready, you&apos;ll be one of the first to know. Until then, keep this profile somewhere you can read it on a hard day.
          </p>
          <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button
              onClick={onRestart}
              style={{
                padding: "13px 18px",
                borderRadius: 999,
                background: "transparent",
                border: "1px solid rgba(44,36,25,0.16)",
                cursor: "pointer",
                fontFamily: "var(--sans)",
                fontSize: 13.5,
                fontWeight: 500,
                color: "var(--ink-soft)",
              }}
            >
              Back to the home page
            </button>
            <button
              onClick={handleShare}
              style={{
                padding: "13px 18px",
                borderRadius: 999,
                background: copied ? "var(--sage-deep)" : "var(--ink)",
                color: "var(--cream)",
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--sans)",
                fontSize: 13.5,
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                transition: "background 0.2s ease",
              }}
            >
              {copied ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                  Link copied
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v13M7 8l5-5 5 5" />
                    <path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                  </svg>
                  Share Inner Circle
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Insight({
  icon,
  label,
  body,
  color,
  deep,
  wash,
}: {
  icon: IconKey;
  label: string;
  body: string;
  color: string;
  deep: string;
  wash: string;
}) {
  return (
    <div
      style={{
        padding: "clamp(18px, 2.4vw, 24px)",
        borderRadius: 18,
        background: "var(--paper)",
        border: "1px solid rgba(44,36,25,0.08)",
        display: "flex",
        gap: 14,
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 12,
          flexShrink: 0,
          background: wash,
          border: `1px solid ${color}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={deep} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {ICONS[icon]}
        </svg>
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: "var(--sans)",
            fontSize: 11,
            fontWeight: 600,
            color: deep,
            letterSpacing: "1px",
            textTransform: "uppercase",
          }}
        >
          {label}
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: "var(--sans)",
            fontSize: 14.5,
            color: "var(--ink)",
            lineHeight: 1.55,
          }}
        >
          {body}
        </div>
      </div>
    </div>
  );
}
