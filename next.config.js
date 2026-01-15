/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Enable static export
  output: "export",

  
  // Optional: useful when hosting in subfolders
  // basePath: "/your-sub-folder",
  // assetPrefix: "/your-sub-folder/",
};

module.exports = nextConfig;
