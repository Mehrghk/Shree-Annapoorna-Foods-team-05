
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#FF6A00",
    },
    background: {
      default: "#F7F8FA",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0d0800",
      secondary: "#3D2903",
    },
  },

  typography: {
    fontFamily: "Arial, sans-serif",
    h5: {
      fontWeight: 700,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  // shape: {
  //   borderRadius: 10,
  // },
});

export default theme;
//1.#DB920B - #FF6A00
//2.#B87B09
//3.#8F5F07
//4.#664405
//5.#3D2903
//6.#0d0800