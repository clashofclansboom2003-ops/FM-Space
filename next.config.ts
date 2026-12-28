import type {NextConfig} from 'next';

const canIndex = process.env.FM_DATA_MODE === 'production' && process.env.FM_SOURCE_APPROVED === 'yes' &&
  process.env.FM_PUBLIC_INDEX === 'yes' && Boolean(process.env.FM_SITE_URL) &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
const config:NextConfig = {
  devIndicators:false,
  allowedDevOrigins:process.env.CODEX_PREVIEW_HOST ? [process.env.CODEX_PREVIEW_HOST] : [],
  async headers() {
    return canIndex ? [] : [{source:'/:path*',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'}]}];
  },
};
export default config;
