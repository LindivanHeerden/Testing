"use client";

import { useState } from "react";
import type { Answer, Question, TypeCode } from "@/lib/quiz-content";

export function WebQuestion({
  index,
  total,
  question,
  onAnswer,
  onBack,
  selectedType,
}: {
  index: number;
  total: number;
  question: Question;
  onAnswer: (a: Answer) => void;
  onBack: () => void;
  selectedType: TypeCode | undefined;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "clamp(24px, 5vw, 56px) clamp(18px, 4vw, 32px) 80px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--sans)",
          fontSize: 11.5,
          fontWeight: 600,
          color: "var(--accent-deep)",
          letterSpacing: "2.5px",
          textTransform: "uppercase",
          animation: "ic_fade 0.4s ease",
        }}
      >
        Question {String(index + 1).padStart(2, "0")}{" "}
        <span style={{ color: "var(--ink-mute)" }}>/ {String(total).padStart(2, "0")}</span>
      </div>

      <h2
        style={{
          margin: "14px 0 0",
          fontFamily: "var(--serif)",
          fontWeight: 400,
          fontSize: "clamp(28px, 4.4vw, 44px)",
          lineHeight: 1.12,
          letterSpacing: "-0.01em",
          color: "var(--ink)",
          textWrap: "pretty" as const,
          animation: "ic_rise 0.5s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        {question.q}
      </h2>

      <div
        style={{
          marginTop: "clamp(24px, 3.5vw, 36px)",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(10px, 1.2vw, 12px)",
        }}
      >
        {question.answers.map((a, i) => {
          const isHovered = hovered === i;
          const isSelected = selectedType === a.type;
          const letter = String.fromCharCode(65 + i);
          return (
            <button
              key={i}
              onClick={() => onAnswer(a)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "clamp(12px, 1.6vw, 16px)",
                textAlign: "left",
                cursor: "pointer",
                padding: "clamp(16px, 2vw, 20px) clamp(16px, 2vw, 20px)",
                borderRadius: 18,
                background: isSelected ? "var(--ink)" : "var(--paper)",
                border: `1.5px solid ${
                  isSelected
                    ? "var(--ink)"
                    : isHovered
                    ? "var(--accent)"
                    : "rgba(44,36,25,0.08)"
                }`,
                color: isSelected ? "var(--cream)" : "var(--ink)",
                fontFamily: "var(--sans)",
                fontSize: "clamp(15px, 1.6vw, 17px)",
                lineHeight: 1.5,
                transition: "all 0.18s ease",
                transform: isHovered && !isSelected ? "translateY(-1px)" : "none",
                boxShadow:
                  isHovered && !isSelected ? "0 8px 18px rgba(44,36,25,0.06)" : "none",
              }}
            >
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 10,
                  flexShrink: 0,
                  background: isSelected ? "var(--accent)" : "var(--cream)",
                  border: `1px solid ${
                    isSelected ? "var(--accent)" : "rgba(44,36,25,0.10)"
                  }`,
                  color: isSelected ? "var(--ink)" : "var(--ink-soft)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--serif)",
                  fontSize: 15,
                  fontWeight: 600,
                  marginTop: 1,
                }}
              >
                {letter}
              </span>
              <span style={{ flex: 1, paddingTop: 3 }}>{a.text}</span>
            </button>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <button
          onClick={onBack}
          style={{
            padding: "10px 16px",
            borderRadius: 999,
            background: "transparent",
            border: "1px solid rgba(44,36,25,0.16)",
            cursor: "pointer",
            fontFamily: "var(--sans)",
            fontSize: 13.5,
            fontWeight: 500,
            color: "var(--ink-soft)",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Back
        </button>
        <div
          style={{
            fontFamily: "var(--serif)",
            fontStyle: "italic",
            fontSize: 14,
            color: "var(--ink-mute)",
          }}
        >
          Honestly is always the best policy
        </div>
      </div>
    </div>
  );
}
