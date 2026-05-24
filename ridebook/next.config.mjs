import nextPWA from "next-pwa";

const withPWA = nextPWA({
  dest: "public",
});

export default withPWA({
  reactStrictMode: true,
});