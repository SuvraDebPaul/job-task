"use client";
import { createContext, useContext } from "react";

export const ThemeContext = createContext({
  theme: "mytheme",
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);
