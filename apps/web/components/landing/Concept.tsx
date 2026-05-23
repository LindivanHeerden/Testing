type ConceptItem = {
  num: string;
  title: string;
  body: string;
  color: string;
};

const CONCEPT_ITEMS: ConceptItem[] = [
  {
    num: "01",
    title: "A growth profile that knows you",
    body:
      "A short, honest quiz reveals your au pair type — how you handle conflict, what trips you up, where you shine. Your profile evolves with you over the year.",
    color: "var(--coral)",
  },
  {
    num: "02",
    title: "Lessons for the conversations that matter",
    body:
      "Short, warm lessons on saying what you mean — asking for a raise, setting limits with the kids, raising something that's been bothering you. Words you can borrow when yours run out.",
    color: "var(--sage)",
  },
  {
    num: "03",
    title: "A circle of au pairs who get it",
    body:
      "Three trusted friends. A pod in your city. The wider community. Concentric rings of support — closer in for the hard stuff, wider out when you just need to feel less alone.",
    color: "var(--gold)",
  },
];

export function Concept() {
  return (
    <section
      id="concept"
      style={{
        padding: "calc(72px * var(--density)) 0 calc(40px * var(--density))",
        position: "relative",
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
            display: "flex",
            flexDirection: "column",
            gap: 14,
            maxWidth: "54ch",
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
            }}
          >
            The idea
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--serif)",
              fontWeight: 400,
              fontSize: "clamp(34px, 5vw, 56px)",
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
              color: "var(--ink)",
              textWrap: "pretty" as const,
            }}
          >
            A companion for the year, not a feed for the day.
          </h2>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--sans)",
              fontSize: "clamp(15px, 1.6vw, 18px)",
              lineHeight: 1.55,
              color: "var(--ink-soft)",
              textWrap: "pretty" as const,
            }}
          >
            Inner Circle does three things — quietly and well.
          </p>
        </div>

        <div
          style={{
            marginTop: "calc(48px * var(--density))",
            display: "grid",
            gap: "clamp(16px, 2.4vw, 28px)",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
          }}
        >
          {CONCEPT_ITEMS.map((item, i) => (
            <ConceptCard key={item.num} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ConceptCard({ item, index }: { item: ConceptItem; index: number }) {
  return (
    <article
      style={{
        padding: "clamp(22px, 2.4vw, 32px)",
        borderRadius: 22,
        background: "var(--paper)",
        border: "1px solid rgba(44,36,25,0.08)",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        animation: `ic_rise 0.7s ${0.1 + index * 0.08}s both cubic-bezier(.2,.7,.2,1)`,
      }}
    >
      <ConceptMark num={item.num} color={item.color} />
      <h3
        style={{
          margin: 0,
          fontFamily: "var(--serif)",
          fontWeight: 400,
          fontSize: "clamp(22px, 2.4vw, 28px)",
          lineHeight: 1.15,
          letterSpacing: "-0.005em",
          color: "var(--ink)",
          textWrap: "pretty" as const,
        }}
      >
        {item.title}
      </h3>
      <p
        style={{
          margin: 0,
          fontFamily: "var(--sans)",
          fontSize: 14.5,
          lineHeight: 1.6,
          color: "var(--ink-soft)",
          textWrap: "pretty" as const,
        }}
      >
        {item.body}
      </p>
    </article>
  );
}

function ConceptMark({ num, color }: { num: string; color: string }) {
  return (
    <div
      aria-hidden
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        gap: 10,
      }}
    >
      <span
        style={{
          fontFamily: "var(--serif)",
          fontStyle: "italic",
          fontSize: 44,
          lineHeight: 1,
          color,
        }}
      >
        {num}
      </span>
      <span
        style={{
          width: 24,
          height: 1,
          background: "currentColor",
          opacity: 0.25,
          display: "inline-block",
          alignSelf: "center",
        }}
      />
    </div>
  );
}
