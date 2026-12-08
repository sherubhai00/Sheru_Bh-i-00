import type { Config } from "tailwindcss";
export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ivory: "#FFF9F3", royal: { 700: "#4C1D95", 600: "#6D28D9" }, gold: "#F59E0B", ink: "#14101F", body: "#4B4560" },
    fontFamily: { sans: ["var(--font-jakarta)", "system-ui", "sans-serif"] },
  } },
} satisfies Config;
