export const colors = {
  cream: "#EFE6D6",
  paper: "#F7F1E4",
  ink: "#1F1B16",
  inkSoft: "#534B41",
  inkMuted: "#8C8378",
  coral: "#D97A6C",
  coralSoft: "#F4D7D2",
  mint: "#D6E8DD",
  mintSoft: "#E8F1EC",
  hairline: "#E4D9C5",
  white: "#FFFFFF",
} as const;

export const fonts = {
  serif: '"Instrument Serif", ui-serif, Georgia, serif',
  sans: '"DM Sans", ui-sans-serif, system-ui, sans-serif',
} as const;

export const radii = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export type PersonalityType = {
  id: string;
  number: string;
  name: string;
  tagline: string;
  traits: string[];
};

export type GrowthTrack = {
  id: string;
  name: string;
  level: number;
  unlocked: boolean;
};
