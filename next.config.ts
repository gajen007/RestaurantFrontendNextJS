import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  //basePath: '/grocerystore',
  /*export after build*/ //only for "npm run build" ! remove this line when "npm run dev"
  //output: 'export',
  /* config options here */
  images: {
    remotePatterns: [
      {
        //protocol: 'https',
        protocol: 'http',
        //hostname: 'grocerystore.kinkiniminkini.com',
        hostname:'localhost/pizzaStoreCodeIgnitorBackend'
        //pathname: '/',
      },
    ],
  },
  /*
  eslint: {
    // Warning: Dangerously allow production builds to successfully complete even if your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  */
};

export default nextConfig;
