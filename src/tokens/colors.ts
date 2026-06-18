/**
 * C2 Design Tokens — Color
 *
 * Dark-mode-first palette inspired by military C2 and situational-awareness displays.
 * Status colors are chosen for high contrast against dark backgrounds and to match
 * widely-used aviation/military conventions (green = go, amber = caution, red = stop).
 */

export const colors = {
  // Backgrounds
  bgPrimary: "#0a0e13",
  bgSecondary: "#141b24",
  bgSurface: "#1c2635",
  bgElevated: "#243040",

  // Borders
  borderSubtle: "#2a3a50",
  borderDefault: "#3a5068",

  // Text
  textPrimary: "#e8edf2",
  textSecondary: "#8fa8c0",
  textMuted: "#506070",

  // Status — vehicle / system state
  statusNominal: "#00e676",      // green
  statusNominalBg: "#00291a",
  statusNominalBorder: "#00703a",

  statusDegraded: "#ffb300",     // amber
  statusDegradedBg: "#261d00",
  statusDegradedBorder: "#8a6000",

  statusOffline: "#f44336",      // red
  statusOfflineBg: "#2a0a08",
  statusOfflineBorder: "#8a1a14",

  statusUnknown: "#607d8b",      // slate
  statusUnknownBg: "#141e24",
  statusUnknownBorder: "#37474f",

  // Alert severity
  alertCritical: "#f44336",
  alertWarning: "#ffb300",
  alertInfo: "#29b6f6",
  alertDebug: "#607d8b",

  // Accent
  accentPrimary: "#29b6f6",      // operator-action blue
  accentHover: "#0288d1",
} as const;

export type ColorToken = keyof typeof colors;
