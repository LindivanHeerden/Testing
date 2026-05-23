export function Footer() {
  return (
    <footer
      style={{
        padding: "36px 0 64px",
        borderTop: "1px solid rgba(44,36,25,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "0 clamp(18px, 4vw, 36px)",
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          alignItems: "baseline",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "var(--serif)",
            fontStyle: "italic",
            fontSize: 20,
            color: "var(--ink)",
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 999, background: "var(--accent)" }} />
          Inner Circle
        </div>
        <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ink-mute)" }}>
          A quiet companion for your au pair year.
        </div>
        <div style={{ fontFamily: "var(--sans)", fontSize: 12, color: "var(--ink-mute)" }}>
          © 2026 Inner Circle
        </div>
      </div>
    </footer>
  );
}
