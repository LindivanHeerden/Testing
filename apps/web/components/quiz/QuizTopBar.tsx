"use client";

export function QuizTopBar({
  onExit,
  progress,
}: {
  onExit: () => void;
  progress: number | null;
}) {
  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        background: "rgba(247,241,232,0.85)",
        backdropFilter: "blur(10px) saturate(140%)",
        WebkitBackdropFilter: "blur(10px) saturate(140%)",
        borderBottom: "1px solid rgba(44,36,25,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: 880,
          margin: "0 auto",
          padding: "14px clamp(18px, 4vw, 32px)",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <button
          onClick={onExit}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: "6px 8px",
            fontFamily: "var(--serif)",
            fontStyle: "italic",
            fontSize: 18,
            color: "var(--ink)",
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 999, background: "var(--accent)" }} />
          Inner Circle
        </button>
        {progress != null && (
          <div
            style={{
              flex: 1,
              height: 5,
              background: "var(--cream-deep)",
              borderRadius: 999,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress * 100}%`,
                height: "100%",
                background: "linear-gradient(90deg, var(--sage) 0%, var(--accent) 100%)",
                borderRadius: 999,
                transition: "width 0.4s ease",
              }}
            />
          </div>
        )}
        <div style={{ marginLeft: "auto" }}>
          <button
            onClick={onExit}
            style={{
              padding: "8px 14px",
              borderRadius: 999,
              background: "transparent",
              border: "1px solid rgba(44,36,25,0.16)",
              cursor: "pointer",
              fontFamily: "var(--sans)",
              fontSize: 13,
              color: "var(--ink-soft)",
              fontWeight: 500,
            }}
          >
            Save & exit
          </button>
        </div>
      </div>
    </div>
  );
}
