export const colors = {
  ink: "#2C2419",
  inkSoft: "#6B5F50",
  inkMute: "#9A8E7E",
  cream: "#F7F1E8",
  creamDeep: "#EFE6D6",
  paper: "#FBF6EE",
  sage: "#7A8B6C",
  sageDeep: "#5C6E50",
  sageWash: "#E4EADD",
  coral: "#E89B8B",
  coralDeep: "#C77562",
  coralWash: "#FBE8E1",
  gold: "#C9A961",
  goldDeep: "#9A7B30",
  goldWash: "#F4ECD8",
  lilac: "#8B6B9E",
  lilacDeep: "#6E527F",
  lilacWash: "#EEE6F0",
  // Back-compat aliases
  coralSoft: "#FBE8E1",
  mint: "#E4EADD",
  mintSoft: "#E4EADD",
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
