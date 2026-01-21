import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';
 
const withNextIntl = createNextIntlPlugin(); // request.ts yolunu otomatik bulur
 
const nextConfig: NextConfig = {
  reactCompiler: true,
};
 
export default withNextIntl(nextConfig);