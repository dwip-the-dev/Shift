import { createTheme, ThemeOptions } from "@mui/material/styles";
// color tokens imported on demand

// Material 3 inspired palette (dynamic seed: teal)
const lightPalette = {
  primary: { main: "#006A6A", light: "#4DB6AC", dark: "#004D4D", contrastText: "#FFFFFF" },
  secondary: { main: "#4A6363", light: "#B2C8C8", dark: "#324B4B", contrastText: "#FFFFFF" },
  tertiary: { main: "#4A5F7F", light: "#B3C7EA", dark: "#324766", contrastText: "#FFFFFF" },
  error: { main: "#BA1A1A", light: "#FFB4AB", dark: "#93000A", contrastText: "#FFFFFF" },
  background: { default: "#F4FBFA", paper: "#FFFFFF" },
  text: { primary: "#191C1C", secondary: "#3F4948" },
};

const darkPalette = {
  primary: { main: "#4DB6AC", light: "#80CBC4", dark: "#006A6A", contrastText: "#003737" },
  secondary: { main: "#B2C8C8", light: "#D0E4E4", dark: "#4A6363", contrastText: "#1F3535" },
  tertiary: { main: "#B3C7EA", light: "#D4E3FC", dark: "#4A5F7F", contrastText: "#1A3050" },
  error: { main: "#FFB4AB", light: "#FFDAD6", dark: "#BA1A1A", contrastText: "#690005" },
  background: { default: "#0E1514", paper: "#1A2120" },
  text: { primary: "#E0E3E2", secondary: "#BFC9C8" },
};

const shape = { borderRadius: 20 };

export function buildTheme(mode: "light" | "dark") {
  const p = mode === "light" ? lightPalette : darkPalette;
  return createTheme({
    palette: {
      mode,
      ...p,
    },
    shape,
    typography: {
      fontFamily: '"Roboto Flex", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontWeight: 700, letterSpacing: -0.5 },
      h2: { fontWeight: 600 },
      h3: { fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600, letterSpacing: 0.2 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 999, paddingLeft: 24, paddingRight: 24 },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: { borderRadius: 24, boxShadow: "none", border: "1px solid rgba(0,0,0,0.06)" },
        },
      },
      MuiPaper: {
        styleOverrides: { root: { borderRadius: 20 } },
      },
      MuiAppBar: {
        styleOverrides: { root: { boxShadow: "none", borderBottom: "1px solid rgba(0,0,0,0.06)" } },
      },
      MuiListItemButton: {
        styleOverrides: { root: { borderRadius: 12 } },
      },
    },
  } as ThemeOptions);
}

export default buildTheme;
