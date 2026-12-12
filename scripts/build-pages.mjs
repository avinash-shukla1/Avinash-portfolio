import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"

const basePath = process.env.PORTFOLIO_BASE_PATH || "/Avinash-portfolio"
const next = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url))
const verify = fileURLToPath(new URL("./verify-pages.mjs", import.meta.url))
const env = { ...process.env, PORTFOLIO_PAGES: "1", PORTFOLIO_BASE_PATH: basePath }

for (const args of [[next, "build"], [verify]]) {
  const result = spawnSync(process.execPath, args, { env, stdio: "inherit" })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status || 1)
}
