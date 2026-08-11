/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/waitlist",
        destination: "/#waitlist",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
