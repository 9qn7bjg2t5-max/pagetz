/**
 * Design system variables
 * These values are also defined in variables.css as CSS custom properties
 */

export const colors = {
  primary: "#000000",
  primaryInverse: "#ffffff",

  secondary: "#f4c20d",
  secondaryDark: "#e8c200",
  secondaryLight: "#f2c200",

  background: {
    default: "#f4f5f6",
    paper: "#ffffff",
    input: "#f8f8f9",
    toggleGroup: "#f1f2f4",
    iconButton: "#ffffff",
    iconButtonHover: "#f5f5f7",
    avatar: "#edf1ff",
    progress: "#ededf0",
  },

  text: {
    primary: "#1c1c1e",
    secondary: "#8e8e93",
  },

  border: {
    divider: "#e5e6ea",
    default: "#eef0f3",
    selected: "#2c9fe5",
    input: "#f0f0f2",
    inputHover: "#d9dadd",
    inputFocused: "#8e8e93",
    iconButton: "#e7e8eb",
  },

  avatar: {
    text: "#2648ff",
  },

  progress: {
    barDark1: "#0c0c0d",
    barDark2: "#161616",
  },

  radio: {
    default: "#c7c8cc",
  },

  checkbox: {
    default: "#e8c200",
  },

  toggleButton: {
    text: "#616161",
    hover: "#dcdde1",
  },
} as const;

export const spacing = {
  containerHorizontal: 16,
  cardPadding: 1.5,
  toggleGroupPadding: 4,
  toggleButtonPadding: "10px 16px",
  inputPadding: 14,
} as const;

export const borderRadius = {
  base: 14,
  card: 16,
  toggleButton: 16,
  progress: 999,
} as const;

export const shadows = {
  card: "0 12px 32px rgba(0, 0, 0, 0.04)",
} as const;

export const typography = {
  fontFamily:
    '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
  fontWeight: {
    medium: 600,
  },
  fontSize: {
    h6: "16px",
    h5: "20px",
    body1: "16px",
    body2: "14px",
    caption: "12px",
  },
} as const;

export const sizes = {
  avatar: 44,
  iconFont: 20,
  progressHeight: 10,
} as const;
