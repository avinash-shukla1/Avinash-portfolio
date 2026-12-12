const pages = process.env.PORTFOLIO_PAGES === "1"
const basePath = process.env.PORTFOLIO_BASE_PATH || "/Avinash-portfolio"

if (pages && !/^\/[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(basePath)) {
  throw new Error("PORTFOLIO_BASE_PATH must be a single project path such as /Avinash-portfolio")
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(pages ? { output: "export", basePath, trailingSlash: true } : {}),
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
