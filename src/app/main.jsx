import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./globals.css";
import { AppRouter } from "./router";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { SavedProvider } from "@/context/SavedContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <SavedProvider>
          <AppRouter />
        </SavedProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>
);