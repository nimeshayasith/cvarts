import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  build: isSsrBuild
    ? {}
    : {
        manifest: true,
        rollupOptions: { input: "src/client.tsx" },
      },
}));
