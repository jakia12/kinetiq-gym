// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.prod.website-files.com" },
      // include any extra hosts you see in your HTML later
    ],
  },
};

export default nextConfig;
