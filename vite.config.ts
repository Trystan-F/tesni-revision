import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function normalizeBase(value: string | undefined): string {
  const raw = (value ?? "/").trim() || "/";
  if (raw === "." || raw === "./") return "./";
  const withLeading = raw.startsWith("/") || raw.startsWith(".") ? raw : `/${raw}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

// Local dev and root hosts use "/". GitHub Pages project sites live under
// /tesni-revision/, so the Pages workflow sets VITE_BASE for that build.
const base = normalizeBase(process.env.VITE_BASE);

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
});
