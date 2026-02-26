import { createTheme } from "@mui/material/styles";

export const appTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#111111",
    },
    secondary: {
      main: "#EEF0F3",
    },
    background: {
      default: "#f2f3f5",
      paper: "#ffffff",
    },
    success: {
      main: "#92e44d",
    },
    error: {
      main: "#ff6b5a",
    },
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: [
      "Pretendard",
      "SUIT",
      "Noto Sans KR",
      "system-ui",
      "sans-serif",
    ].join(","),
    h4: {
      fontWeight: 700,
      letterSpacing: "-0.03em",
    },
    h5: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h6: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 22,
          boxShadow: "none",
          border: "1px solid #e8eaee",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
        },
      },
    },
  },
});
