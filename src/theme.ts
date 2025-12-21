import { createTheme } from "@mui/material/styles";
import { colors, borderRadius, typography, spacing, shadows, sizes } from "./styles/variables";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: colors.primary },
    secondary: { main: colors.secondary },
    background: { default: colors.background.default, paper: colors.background.paper },
    text: {
      primary: colors.text.primary,
      secondary: colors.text.secondary,
    },
    divider: colors.border.divider,
  },
  shape: {
    borderRadius: borderRadius.base,
  },
  typography: {
    fontFamily: typography.fontFamily,
    h6: { fontWeight: typography.fontWeight.medium, fontSize: typography.fontSize.h6 },
    h5: { fontWeight: typography.fontWeight.medium, fontSize: typography.fontSize.h5 },
    body1: { fontSize: typography.fontSize.body1 },
    body2: { fontSize: typography.fontSize.body2 },
    caption: { fontSize: typography.fontSize.caption, color: colors.text.secondary },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: colors.background.default,
          fontFamily: typography.fontFamily,
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: spacing.containerHorizontal,
          paddingRight: spacing.containerHorizontal,
        },
      },
    },
    MuiCard: {
      defaultProps: {
        variant: "outlined",
      },
      styleOverrides: {
        root: {
          boxShadow: shadows.card,
          borderRadius: borderRadius.card,
          padding: `${spacing.cardPadding * 8}px`,
          "&.bank-card": {
            cursor: "pointer",
            padding: `${spacing.cardPadding * 8}px`,
            boxShadow: "none",
            border: "none",
          },
          "&.bank-card-default": {
            padding: `${spacing.cardPadding * 8}px`,
            boxShadow: "none",
            border: "none",
          },
          "&.amount-card": {
            border: `1px solid ${colors.border.default}`,
            padding: `${spacing.cardPadding * 8}px`,
            "&.selected": {
              border: `1.5px solid ${colors.border.selected}`,
            },
          },
          "&.requisite-type-selector": {
            padding: "10px",
          },
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          backgroundColor: "transparent",
          gap: 8,
          "& .MuiToggleButton-root": {
            borderRadius: `${borderRadius.toggleButton}px`,
          },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          border: "none",
          borderRadius: `${borderRadius.toggleButton}px`,
          padding: spacing.toggleButtonPadding,
          fontWeight: typography.fontWeight.medium,
          color: colors.toggleButton.text,
          backgroundColor: colors.background.paper,
          "&.Mui-selected": {
            backgroundColor: colors.primary,
            color: colors.primaryInverse,
            "&:hover": {
              backgroundColor: colors.primary,
            },
          },
          "&:hover": {
            backgroundColor: colors.background.paper,
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        fullWidth: true,
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: colors.background.input,
          borderRadius: borderRadius.base,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: colors.border.input,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: colors.border.inputHover,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: colors.border.inputFocused,
          },
        },
        input: {
          padding: `${spacing.inputPadding}px ${spacing.inputPadding}px`,
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        h6: {
          "&.section-title": {
            marginBottom: "12px",
          },
        },
        h5: {
          "&.flex-grow": {
            flexGrow: 1,
          },
        },
        caption: {
          "&.flex-1": {
            flex: 1,
          },
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          color: colors.text.secondary,
          fontWeight: typography.fontWeight.medium,
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: colors.checkbox.default,
          "&.Mui-checked": {
            color: colors.secondaryLight,
          },
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          color: colors.radio.default,
          "&.Mui-checked": {
            color: colors.secondaryLight,
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          border: `1px solid ${colors.border.iconButton}`,
          backgroundColor: colors.background.iconButton,
          "&:hover": {
            backgroundColor: colors.background.iconButtonHover,
          },
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: sizes.progressHeight,
          borderRadius: borderRadius.progress,
          backgroundColor: colors.background.progress,
          flex: 1,
        },
        bar: {
          borderRadius: borderRadius.progress,
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          "&.bank-card-avatar": {
            backgroundColor: colors.background.avatar,
            width: sizes.avatar,
            height: sizes.avatar,
            color: colors.avatar.text,
            fontSize: `${sizes.iconFont}px`,
            fontWeight: typography.fontWeight.medium,
          },
        },
      },
    },
    MuiStack: {
      styleOverrides: {
        root: {
          "&.section-header": {
            marginBottom: "12px",
          },
          "&.section-fields": {
            marginTop: "12px",
          },
          "&.amounts-section-labels": {
            marginBottom: "8px",
          },
          "&.amounts-section-cards": {
            marginBottom: "12px",
          },
        },
      },
    },
  },
});

export default theme;
