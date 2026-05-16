import type { Config } from "tailwindcss";
import { colors, fonts } from "@inner-circle/design-system";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: colors.cream,
        paper: colors.paper,
        ink: colors.ink,
        "ink-soft": colors.inkSoft,
        "ink-muted": colors.inkMuted,
        coral: colors.coral,
        "coral-soft": colors.coralSoft,
        mint: colors.mint,
        "mint-soft": colors.mintSoft,
        hairline: colors.hairline,
      },
      fontFamily: {
        serif: fonts.serif.split(","),
        sans: fonts.sans.split(","),
      },
    },
  },
  plugins: [],
};

export default config;
