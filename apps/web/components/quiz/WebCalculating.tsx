"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "Reading your answers…",
  "Comparing with 12,000 au pairs…",
  "Finding your unique pattern…",
  "Crafting your profile…",
];

export function WebCalculating({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = MESSAGES.map((_, i) => setTimeout(() => setStep(i + 1), 700 * (i + 1)));
    const done = setTimeout(onDone, 700 * MESSAGES.length + 600);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
    };
  }, [onDone]);

  return (
    <div
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "clamp(48px, 10vw, 120px) clamp(18px, 4vw, 32px) 80px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div style={{ position: "relative", width: 140, height: 140 }}>
        <svg
          width="140"
          height="140"
          viewBox="0 0 140 140"
          style={{ animation: "ic_spin 3s linear infinite" }}
        >
          <circle cx="70" cy="70" r="60" fill="none" stroke="var(--accent-wash)" strokeWidth="2" strokeDasharray="4 6" />
          <circle cx="70" cy="70" r="44" fill="none" stroke="var(--sage)" strokeWidth="2" />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--serif)",
            fontStyle: "italic",
            fontSize: 48,
            color: "var(--ink)",
          }}
        >
          ?
        </div>
      </div>

      <div
        style={{
          marginTop: 28,
          fontFamily: "var(--serif)",
          fontStyle: "italic",
          fontSize: "clamp(22px, 3vw, 28px)",
          color: "var(--ink)",
        }}
      >
        One moment…
      </div>

      <div
        style={{
          marginTop: 24,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          alignItems: "flex-start",
          minHeight: 140,
        }}
      >
        {MESSAGES.slice(0, step).map((m, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "var(--sans)",
              fontSize: 14,
              color: "var(--ink-soft)",
              animation: "ic_fade 0.4s ease",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7" />
            </svg>
            {m}
          </div>
        ))}
      </div>
    </div>
  );
}
