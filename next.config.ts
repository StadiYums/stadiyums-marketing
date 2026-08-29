import type { NextConfig } from "next";

const repo = "stadiyums-marketing";
const githubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: githubPages ? `/${repo}` : "",
};

export default nextConfig;
