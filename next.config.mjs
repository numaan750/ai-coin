const remoteImagePatterns = [
  {
    protocol: "https",
    hostname: "res.cloudinary.com",
  },
];

try {
  const apiUrl = new URL(process.env.RANKONPILOT_API_URL);
  if (["http:", "https:"].includes(apiUrl.protocol)) {
    remoteImagePatterns.push({
      protocol: apiUrl.protocol.slice(0, -1),
      hostname: apiUrl.hostname,
      port: apiUrl.port,
    });
  }
} catch {
  // The blog already handles missing or invalid API configuration gracefully.
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    remotePatterns: remoteImagePatterns,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
