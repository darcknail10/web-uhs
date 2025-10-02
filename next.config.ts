import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: process.env.NODE_ENV !== 'development',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'devchhstorage01.blob.core.windows.net',
      },
      {
        protocol: 'https',
        hostname: 'chhstorageaccount.blob.core.windows.net',
      },
      {
        protocol: 'https',
        hostname: 'chhstorage01.blob.core.windows.net',
      },
      {
        protocol: 'https',
        hostname: 'dev-chiassets.chonghua.com.ph',
      },
      {
        protocol: 'https',
        hostname: 'dev-pxiuhs-api.chonghua.com.ph',
      },
      {
        protocol: 'https',
        hostname: 'dev2-pxiuhs-api.chonghua.com.ph',
      },
      {
        protocol: 'https',
        hostname: 'uat-pxiuhs-api.chonghua.com.ph',
      },
      {
        protocol: 'https',
        hostname: 'prod-pxiuhs-api.chonghua.com.ph',
      },
      {
        protocol: 'https',
        hostname: 'doki.chonghua.com.ph',
      },
      {
        protocol: 'https',
        hostname: 'sdg-doki.chonghua.com.ph',
      },
      {
        protocol: 'https',
        hostname: 'doki.chonghua.com.phassets',
      },
    ],
  },
}

export default nextConfig
