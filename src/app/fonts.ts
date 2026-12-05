import { Lexend_Exa, Montserrat, Unbounded } from "next/font/google";

// Stand-ins for the GDV fonts. To switch to the real ones, replace these with
// next/font/local pointing at .woff2 files in src/app/fonts/ and keep the same
// CSS variable names, so globals.css does not change.
export const display = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["700"],
});

export const accent = Lexend_Exa({
  variable: "--font-lexend-exa",
  subsets: ["latin"],
  weight: ["300"],
});

export const body = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  // Italic for the Figma "Caption" style.
  style: ["normal", "italic"],
});

export const fontVariables = `${display.variable} ${accent.variable} ${body.variable}`;
