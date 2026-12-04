import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site estático na pasta out/, publicado no GitHub Pages em /cafeterias
  output: "export",
  basePath: "/cafeterias",
  images: { unoptimized: true },
};

export default nextConfig;
