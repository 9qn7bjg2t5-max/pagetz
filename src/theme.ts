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
            boxShadow: "none",
            "&.selected": {
              border: `1.5px solid ${colors.border.selected}`,
            },
          },
          "&.requisite-type-selector": {
            padding: "14px",
            borderRadius: "8px",
            boxShadow: "none",
            borderColor: "var(--color-border-input)",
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
    MuiFormControl: {
      styleOverrides: {
        root: {
          borderStyle: "none",
          borderWidth: "0px",
          borderColor: "rgba(0, 0, 0, 0)",
          borderImage: "none",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "var(--color-background-paper)",
          background: "unset",
          borderRadius: "8px",
          borderStyle: "solid",
          borderWidth: "1px",
          borderColor: "var(--color-border-input)",
          borderImage: "none",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--color-border-input)",
            borderStyle: "solid",
            borderWidth: "1px",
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
            textAlign: "center",
          },
        },
        caption: {
          "&.flex-1": {
            flex: 1,
          },
          "&.label-left": {
            textAlign: "left",
          },
          "&.label-right": {
            textAlign: "right",
            fontSize: "14px",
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
          marginLeft: 0,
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
          backgroundColor: "var(--color-background-default)",
          "&:hover": {
            backgroundColor: colors.background.iconButtonHover,
          },
          "&.MuiIconButton-sizeSmall": {
            backgroundColor: "unset",
            background: "unset",
          },
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: sizes.progressHeight,
          borderRadius: borderRadius.progress,
          backgroundColor: "var(--color-primary-inverse)",
          color: "var(--color-primary-inverse)",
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
            marginBottom: "16px",
          },
        },
      },
    },
  },
});

export default theme;
