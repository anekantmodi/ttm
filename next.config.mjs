/** @type {import('next').NextConfig} */
const nextConfig = {
  // Mongoose uses some features that need to be excluded from edge runtime
  serverExternalPackages: ['mongoose', 'bcrypt'],
};

export default nextConfig;
