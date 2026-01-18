"use client";
import { useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

// --- Utilities ---
const getCookie = (name) => {
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return match ? match.split("=")[1] : null;
};

const setCookie = (name, value, days = 365) => {
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}`;
};

export default function ThemeProvider({ initialTheme = "mytheme", children }) {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    const htmlTheme = document.documentElement.getAttribute("data-theme");
    const cookieTheme = getCookie("theme");
    const resolvedTheme = cookieTheme || htmlTheme || initialTheme;

    document.documentElement.setAttribute("data-theme", resolvedTheme);
    setTheme(resolvedTheme);
    setMounted(true);
  }, [initialTheme]);

  const toggleTheme = () => {
    const newTheme = theme === "mydark" ? "mytheme" : "mydark";
    document.documentElement.setAttribute("data-theme", newTheme);
    setCookie("theme", newTheme);
    setTheme(newTheme);
  };

  if (!mounted) return null; // prevent hydration mismatch

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
