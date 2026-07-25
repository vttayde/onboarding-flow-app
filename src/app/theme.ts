import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: { main: '#285e48' },
    secondary: { main: '#c9623b' },
    background: { default: '#f4f7f2' },
  },
  shape: { borderRadius: 12 },
  typography: { fontFamily: 'Inter, Arial, sans-serif', h4: { fontWeight: 700 } },
  components: {
    MuiButton: {
      defaultProps: { variant: 'contained', disableElevation: true },
      styleOverrides: { root: { textTransform: 'none', fontWeight: 700 } },
    },
  },
})
