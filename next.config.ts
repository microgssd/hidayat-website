import type { NextConfig } from 'next';
const config: NextConfig = {
  poweredByHeader: false,
  // The scripture files are read at request time, so they must travel with the server functions.
  outputFileTracingIncludes: { '/**': ['./data/**/*'] },
  outputFileTracingRoot: __dirname,
  async headers() {
    return [{ source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=(self)' },
    ] }];
  },
};
export default config;
