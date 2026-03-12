import { createTheme } from '@mui/material/styles';
import { themeVariables } from './theme-variables';

export const appTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: themeVariables.colors.primary
    },
    secondary: {
      main: themeVariables.colors.secondary
    },
    background: {
      default: themeVariables.colors.backgroundDefault,
      paper: themeVariables.colors.backgroundPaper
    },
    text: {
      primary: themeVariables.colors.textPrimary,
      secondary: themeVariables.colors.textSecondary
    }
  },
  shape: {
    borderRadius: themeVariables.shape.borderRadius
  },
  spacing: themeVariables.spacingUnit,
  typography: {
    fontFamily: themeVariables.typography.fontFamily,
    button: {
      textTransform: 'none',
      fontWeight: 600
    }
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true
      }
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0
      }
    }
  }
});
