import { defineConfig } from "@playwright/test";
export default defineConfig({
  use: {
    baseURL: "http://127.0.0.1:4191/HowItWorks/",
    contextOptions: { reducedMotion: "reduce" },
  },
  webServer: {
    command:
      "npx vite preview --base=/HowItWorks/ --host 127.0.0.1 --port 4191 --strictPort",
    url: "http://127.0.0.1:4191/HowItWorks/",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 1000 } } },
    { name: "mobile", use: { viewport: { width: 375, height: 812 } } },
  ],
});
