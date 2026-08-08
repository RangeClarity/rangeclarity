import { Instrument_Serif, Manrope, IBM_Plex_Mono } from "next/font/google";

/**
 * premium-landing-v7 typography system.
 * - Display: Instrument Serif — refined editorial headline face.
 * - Sans/UI: Manrope — highly legible contemporary sans for body + UI.
 * - Data:    IBM Plex Mono — restrained monospace, market labels + data only.
 *
 * All self-hosted at build via next/font (no runtime Google request, no layout
 * shift). Robust system fallbacks are attached automatically by next/font.
 */
export const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  fallback: [
    "ui-sans-serif",
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "Roboto",
    "Helvetica",
    "Arial",
    "sans-serif",
  ],
});

export const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
});

/** Space-joined CSS variable classes to apply on the page root wrapper. */
export const fontVars = `${display.variable} ${sans.variable} ${mono.variable}`;
