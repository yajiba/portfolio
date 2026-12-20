import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import path from "node:path";

const config: NextConfig = {
  turbopack: { root: path.resolve(".") },
  devIndicators: false,
};

export default createMDX()(config);
