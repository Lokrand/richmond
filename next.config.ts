import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    experimental: {
        serverActions: {
            bodySizeLimit: '50mb',
        },
    },
    images: {
        remotePatterns: [
            new URL('/**', process.env.NEXT_PUBLIC_BASE_S3_URL ?? 'http://localhost:9900'),
            {
                protocol: 'https',
                hostname: 'richmond-s3.akorz.duckdns.org',
                port: '',
                pathname: '/**',
            },
        ],
    },
};

export default nextConfig;
