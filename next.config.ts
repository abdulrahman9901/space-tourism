import type { NextConfig } from "next";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const rootDir = dirname(fileURLToPath(import.meta.url));
const nm = (...segments: string[]) => resolve(rootDir, "node_modules", ...segments);

const nextConfig: NextConfig = {
  turbopack: {
    root: rootDir,
    resolveAlias: {
      tailwindcss: nm("tailwindcss", "index.css"),
      "@tailwindcss/postcss": nm("@tailwindcss", "postcss"),
      "@tailwindcss/node": nm("@tailwindcss", "node"),
    },
  },
};

export default nextConfig;
