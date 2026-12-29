import type { NextConfig } from "next";

// The dev badge would show in every screen preview, which are pages in frames. Errors still appear.
const config: NextConfig = { turbopack: { root: import.meta.dirname }, devIndicators: false };

export default config;
