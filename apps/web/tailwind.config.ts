import type { Config } from "tailwindcss";
import { colors, fonts } from "@inner-circle/design-system";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: colors.ink,
        "ink-soft": colors.inkSoft,
        "ink-mute": colors.inkMute,
        "ink-muted": colors.inkMute,
        cream: colors.cream,
        "cream-deep": colors.creamDeep,
        paper: colors.paper,
        sage: colors.sage,
        "sage-deep": colors.sageDeep,
        "sage-wash": colors.sageWash,
        coral: colors.coral,
        "coral-deep": colors.coralDeep,
        "coral-wash": colors.coralWash,
        "coral-soft": colors.coralSoft,
        gold: colors.gold,
        "gold-deep": colors.goldDeep,
        "gold-wash": colors.goldWash,
        lilac: colors.lilac,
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
