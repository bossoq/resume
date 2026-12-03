import { defineConfig } from "vitest/config";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { svelteTesting } from "@testing-library/svelte/vite";
import { fullVersionLink, ogImageUrl } from "./src/data.ts";

const headers = [
  `<title>Kittipos Wajakajornrit - Resumette</title>`,
  `<meta name="title" content="Kittipos Wajakajornrit - Resumette" />`,
  `<meta name="description" content="Interactive & printable résumé with tailored skills fitted in single letter page." />`,
  `<meta name="viewport" content="width=device-width, initial-scale=1" />`,
  `<meta property="og:url" content="${fullVersionLink}" />`,
  `<meta property="og:type" content="website" />`,
  `<meta property="og:title" content="Kittipos Wajakajornrit - Resumette" />`,
  `<meta property="og:description" content="Interactive & printable résumé with tailored skills fitted in single letter page." />`,
  `<meta property="og:image" content="${ogImageUrl}" />`,
  `<meta name="twitter:title" content="Kittipos Wajakajornrit - Resumette" />`,
  `<meta name="twitter:card" content="summary_large_image" />`,
  `<meta name="twitter:image" content="${ogImageUrl}" />`,
];

const htmlPlugin = () => {
  return {
    name: "html-transform",
    transformIndexHtml(html) {
      return html.replace(
        /<!-- This comment will be replaced with htmlPlugin in vite.config.js -->/,
        headers.join("\n")
      );
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), svelte(), svelteTesting(), htmlPlugin()],
  test: {
    environment: "jsdom",
    setupFiles: ["./test/setup.ts"],
  },
});
