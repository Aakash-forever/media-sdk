import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: "@media-sdk/core",
        replacement: path.resolve(__dirname, "../../packages/media-core/src"),
      },
      {
        find: "@media-sdk/react",
        replacement: path.resolve(__dirname, "../../packages/media-react/src"),
      },
      {
        find: "@media-sdk/ui-react",
        replacement: path.resolve(
          __dirname,
          "../../packages/media-ui-react/src",
        ),
      },
    ],
  },
});
