// VEON demo base: technical setup only. Visual design comes from design/concept.md.
// One-page demo served from a sub-path (GitHub Pages): CSS and JS are inlined, public/ files are referenced
// with relative paths (img/…, fonts/…), so the build works at any base.
import { defineConfig } from "astro/config";

export default defineConfig({
  build: { inlineStylesheets: "always" },
  compressHTML: true,
  devToolbar: { enabled: false },
});
