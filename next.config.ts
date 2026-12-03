import type { NextConfig } from "next";
// all okay phme
const nextConfig: NextConfig = {
    experimental: {
        turbopackUseSystemTlsCerts: true,
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "i.ibb.co.com",
            },
        ],
    },
};

export default nextConfig;
