export const palette = {
  white: "#FFFFFF",
  lilac100: "#E5D0FF",
  lilac200: "#DABCFF",
  lilac300: "#CCA3FF",
  lilac400: "#BF8BFF",
};

export const colors = {
  accent: palette.lilac400,
  accentPressed: "#AE74F5",
  onAccent: "#2B1A47",
  primary: "#6B42B8",
  primaryDark: "#55349A",
  primarySoft: palette.lilac100,

  lilac: palette.lilac200,
  lilacSoft: palette.lilac100,
  lilacDeep: palette.lilac300,

  background: "#FBF7FF",
  surface: palette.white,
  field: "#FDFAFF",
  tint: "#F6EEFF",

  text: "#2B1A47",
  textSecondary: "#5E4B7A",
  textMuted: "#7D6E96",
  placeholder: "#A897C2",

  border: "#EBDDFF",
  borderStrong: palette.lilac100,

  error: "#C2385E",
  errorSoft: "#FDECF2",
  errorBorder: "#F5CAD7",
  warning: "#A2561E",
  warningSoft: "#FFEEDD",
  success: "#2F8F68",
  successSoft: "#E4F5EC",

  white: palette.white,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  full: 999,
};

export const shadows = {
  card: {
    shadowColor: "#2B1A47",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  float: {
    shadowColor: "#2B1A47",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
};
