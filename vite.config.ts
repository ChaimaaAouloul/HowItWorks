import { defineConfig } from "vite";

// The lazy gear viewer only shares React with the lesson catalog. Keep that
// dependency stable so publishing a new lesson doesn't invalidate the viewer.
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id))
            return "react";
        },
      },
    },
  },
});
