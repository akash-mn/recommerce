/**
 * Recommerce Elite — Design Tokens
 * Source: Stitch Screen #7 "Recommerce Elite - Corporate Animated Experience"
 * These mirror the CSS custom properties in globals.css 1:1 so components
 * can reference tokens from TS (e.g. chart colors, inline styles) without
 * hardcoding hex values in more than one place.
 */

export const colors = {
  primary: "#780026",
  onPrimary: "#ffffff",
  primaryContainer: "#9f1239",
  onPrimaryContainer: "#ffadb6",
  inversePrimary: "#ffb2ba",

  secondary: "#515f74",
  onSecondary: "#ffffff",
  secondaryContainer: "#d5e3fd",
  onSecondaryContainer: "#57657b",

  tertiary: "#004231",
  onTertiary: "#ffffff",
  tertiaryContainer: "#005c45",
  onTertiaryContainer: "#88d2b5",

  error: "#ba1a1a",
  onError: "#ffffff",
  errorContainer: "#ffdad6",
  onErrorContainer: "#93000a",

  surface: "#f7f9fb",
  surfaceDim: "#d8dadc",
  surfaceBright: "#f7f9fb",
  surfaceContainerLowest: "#ffffff",
  surfaceContainerLow: "#f2f4f6",
  surfaceContainer: "#eceef0",
  surfaceContainerHigh: "#e6e8ea",
  surfaceContainerHighest: "#e0e3e5",
  surfaceVariant: "#e0e3e5",
  surfaceTint: "#b32446",

  onSurface: "#191c1e",
  onSurfaceVariant: "#594143",
  outline: "#8c7072",
  outlineVariant: "#e0bec1",
  inverseSurface: "#2d3133",
  inverseOnSurface: "#eff1f3",

  background: "#f7f9fb",
  onBackground: "#191c1e",
} as const;

export const fonts = {
  headline: "var(--font-montserrat)",
  body: "var(--font-merriweather)",
  label: "var(--font-montserrat)",
} as const;

export const spacing = {
  base: "4px",
  xs: "12px",
  sm: "16px",
  md: "24px",
  lg: "48px",
  xl: "80px",
  "2xl": "120px",
  gutter: "24px",
  containerMax: "1280px",
  marginDesktop: "64px",
  marginMobile: "20px",
} as const;

export const radius = {
  DEFAULT: "0.25rem",
  lg: "0.5rem",
  xl: "0.75rem",
  "2xl": "1rem",
  "3xl": "1.5rem",
  full: "9999px",
  input: "12px",
} as const;

export const shadows = {
  premium: "0 20px 40px -12px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.03)",
  premiumCard: "0 10px 30px -10px rgba(0,0,0,0.05), 0 4px 6px -4px rgba(0,0,0,0.02)",
  soft: "0 4px 12px 0 rgba(0,0,0,0.03)",
} as const;

/** Cities where doorstep pickup is currently available. */
export const localHubs = ["Bengaluru", "Hyderabad", "Mumbai", "Delhi", "Pune", "Chennai"] as const;
