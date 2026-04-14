import type { NextConfig } from "next";

const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const useGithubPagesBasePath = Boolean(process.env.GITHUB_ACTIONS && repoName);

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: useGithubPagesBasePath && repoName ? `/${repoName}` : "",
  assetPrefix: useGithubPagesBasePath && repoName ? `/${repoName}/` : undefined,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
