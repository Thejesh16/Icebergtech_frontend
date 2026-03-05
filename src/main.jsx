import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { ThemeProvider, CssBaseline } from "@mui/material";
import ThemeFactory from "./theme/ThemeFactory";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={ThemeFactory}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);