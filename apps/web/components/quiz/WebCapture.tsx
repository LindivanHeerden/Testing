"use client";

import { useState } from "react";

export type LeadData = {
  name: string;
  email: string;
  phone: string;
  country: string;
};

export function WebCapture({
  onSubmit,
  onBack,
}: {
  onSubmit: (d: LeadData) => void;
  onBack: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [agree, setAgree] = useState(true);

  const valid =
    name.trim().length >= 1 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    agree;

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
          color: "var(--sage-deep)",
          letterSpacing: "2.5px",
          textTransform: "uppercase",
        }}
      >
        Almost there
      </div>

      <h1
        style={{
          margin: "14px 0 0",
          fontFamily: "var(--serif)",
          fontWeight: 400,
          fontSize: "clamp(40px, 6vw, 64px)",
          lineHeight: 1.02,
          letterSpacing: "-0.02em",
          color: "var(--ink)",
          textWrap: "pretty" as const,
        }}
      >
        Your <span style={{ fontStyle: "italic", color: "var(--accent)" }}>au pair type</span> is ready.
      </h1>

      <p
        style={{
          margin: "18px 0 0",
          maxWidth: "50ch",
          fontFamily: "var(--sans)",
          fontSize: "clamp(15px, 1.6vw, 17px)",
          lineHeight: 1.55,
          color: "var(--ink-soft)",
          textWrap: "pretty" as const,
        }}
      >
        Tell us where to send it. You&apos;ll see your result here, and we&apos;ll save you a place in line for the app when it opens.
      </p>

      <div
        className="ic-form-grid"
        style={{
          marginTop: 32,
          display: "grid",
          gap: 14,
          gridTemplateColumns: "1fr",
        }}
      >
        <Field label="First name" value={name} onChange={setName} placeholder="Sophie" />
        <Field label="Email" value={email} onChange={setEmail} placeholder="sophie@example.com" type="email" />
        <Field label="Phone (optional)" value={phone} onChange={setPhone} placeholder="+31 6 12 34 56 78" type="tel" full />
        <Field label="Host country (optional)" value={country} onChange={setCountry} placeholder="Netherlands" full />
      </div>

      <label
        style={{
          marginTop: 18,
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
          cursor: "pointer",
          fontFamily: "var(--sans)",
          fontSize: 13.5,
          color: "var(--ink-soft)",
          lineHeight: 1.5,
        }}
      >
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          style={{ marginTop: 3, width: 16, height: 16, accentColor: "var(--accent-deep)" }}
        />
        <span>Send me my result and add me to the Inner Circle waitlist. Occasional letters, no spam.</span>
      </label>

      <div
        style={{
          marginTop: 28,
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          alignItems: "center",
        }}
      >
        <button
          onClick={() => valid && onSubmit({ name, email, phone, country })}
          disabled={!valid}
          style={{
            padding: "16px 24px",
            borderRadius: 999,
            background: valid ? "var(--ink)" : "var(--cream-deep)",
            color: valid ? "var(--cream)" : "var(--ink-mute)",
            border: "none",
            cursor: valid ? "pointer" : "not-allowed",
            fontFamily: "var(--sans)",
            fontSize: 15,
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            boxShadow: valid ? "0 10px 24px rgba(44,36,25,0.18)" : "none",
            transition: "all 0.18s ease",
          }}
        >
          See my results
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
        <button
          onClick={onBack}
          style={{
            padding: "14px 16px",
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
          Back to last question
        </button>
      </div>
      <style>{`
        @media (min-width: 640px) {
          .ic-form-grid { grid-template-columns: 1fr 1fr; }
          .ic-form-grid > .ic-field-full { grid-column: 1 / -1; }
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  full = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  full?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div className={full ? "ic-field-full" : ""}>
      <label
        style={{
          display: "block",
          marginBottom: 6,
          fontFamily: "var(--sans)",
          fontSize: 11,
          fontWeight: 600,
          color: "var(--ink-soft)",
          letterSpacing: "0.8px",
          textTransform: "uppercase",
        }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: "14px 16px",
          borderRadius: 14,
          background: "var(--paper)",
          border: `1.5px solid ${focused ? "var(--accent)" : "rgba(44,36,25,0.10)"}`,
          fontFamily: "var(--sans)",
          fontSize: 15,
          color: "var(--ink)",
          outline: "none",
          transition: "border-color 0.18s ease",
        }}
      />
    </div>
  );
}
