import { defineConfig } from "vitest/config"
import viteReact from "@vitejs/plugin-react"

/**
 * Vitest config, kept separate from vite.config.ts on purpose.
 *
 * vite.config.ts loads the Cloudflare plugin, which starts workerd and
 * crashes Vitest at startup. Tests run in Node + jsdom instead. Code that
 * imports `cloudflare:workers` (bindings) can't run here, so keep that code
 * thin and test the logic around it.
 */
export default defineConfig({
  plugins: [viteReact()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
  },
})
