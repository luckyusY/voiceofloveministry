/** @type {import('next').NextConfig} */
const donationsEnabled = process.env.NEXT_PUBLIC_DONATIONS_ENABLED === "true";

const nextConfig = {
  reactStrictMode: true,
  // Pin the workspace root so Turbopack ignores any stray lockfiles
  // elsewhere on the machine (e.g. in the home directory).
  turbopack: {
    root: import.meta.dirname,
  },
  async redirects() {
    return donationsEnabled
      ? []
      : [
          {
            source: "/donate",
            destination: "/",
            permanent: false,
          },
        ];
  },
};

export default nextConfig;
