import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: { main: '#285e48', light: '#dbeee4', dark: '#173d2d' },
    secondary: { main: '#c9623b' },
    background: { default: '#f4f7f2', paper: '#ffffff' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: 'Inter, Arial, sans-serif',
    h4: { fontWeight: 800, letterSpacing: '-0.03em' },
    subtitle2: { fontWeight: 700 },
  },
  components: {
    MuiButton: {
      defaultProps: { variant: 'contained', disableElevation: true },
      styleOverrides: { root: { textTransform: 'none', fontWeight: 700, minHeight: 44 } },
    },
    MuiPaper: {
      styleOverrides: {
        root: { borderRadius: 20, boxShadow: '0 20px 48px rgba(33, 70, 51, 0.09)' },
      },
    },
    MuiTextField: {
      defaultProps: { fullWidth: true, variant: 'outlined' },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { backgroundColor: '#fcfdfb' } },
    },
    MuiStepLabel: {
      styleOverrides: { label: { fontSize: '0.75rem', fontWeight: 600 } },
    },
  },
})
