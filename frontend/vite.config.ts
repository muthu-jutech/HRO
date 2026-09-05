// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "./src/server" },
  },
  vite: {
    server: {
      port: 8080,
      strictPort: true,
      proxy: {
        '/auth': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
        '/email': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
        '/recruiters': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
        '/candidates': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
        '/jobs': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
        '/applications': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
        '/credits': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
        '/users': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
      },
    },
    build: {
      rollupOptions: {
        onwarn(warning, warn) {
          // Suppress this specific warning about dynamic imports
          if (warning.code === 'MODULE_NOT_DIRECT_DEPENDENCY') {
            return;
          }
          warn(warning);
        },
      },
    },
  },
});
