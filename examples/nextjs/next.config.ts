import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["chat", "@chat-adapter/state-memory"],
  typescript: {
    ignoreBuildErrors: true,
  },
  webpack(config) {
    // Force webpack to use the compiled dist rather than the file: symlink's src/
    config.resolve.alias["chat-adapter-zoom"] = path.resolve(
      __dirname,
      "../../dist/index.js"
    );
    return config;
  },
};

export default nextConfig;
