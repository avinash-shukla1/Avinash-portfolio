import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

const prefix = process.env.PORTFOLIO_BASE_PATH || "/Avinash-portfolio"
const out = path.resolve("out")
const html = readFileSync(path.join(out, "index.html"), "utf8")
const urls = Array.from(html.matchAll(/\b(?:src|href)="([^"]*)"/g), ([, url]) => url)
const local = [...new Set(urls.filter((url) => url.startsWith("/") && !url.startsWith("//")))]
assert.match(html, /Avinash Shukla/, "Portfolio homepage is missing")
assert(local.some((url) => url.startsWith(`${prefix}/_next/static/`) && url.includes(".js")), "Missing project-prefixed scripts")
assert(local.some((url) => url.startsWith(`${prefix}/_next/static/`) && url.includes(".css")), "Missing project-prefixed styles")
for (const url of local) {
  const pathname = url.split(/[?#]/)[0]
  assert(pathname === prefix || pathname.startsWith(prefix + "/"), `Unprefixed URL: ${url}`)
  const asset = path.join(out, decodeURIComponent(pathname.slice(prefix.length)))
  assert(existsSync(asset), `Missing exported file for ${url}`)
}
for (const url of [
  "https://avinash-shukla1.github.io/obys.agency-clone/",
  "https://github.com/avinash-shukla1/obys.agency-clone",
  "https://whatsapp-clone-51kmwvfkb-avinash-shukla1s-projects.vercel.app/",
  "https://github.com/avinash-shukla1/whatsapp-clone",
]) {
  assert(urls.includes(url), `Missing project link: ${url}`)
}
assert(urls.some((url) => url.startsWith("mailto:")), "Missing working email contact action")
assert(!html.includes("Message sent!"), "Fake message confirmation must not appear")
console.log(`Static portfolio verified: ${local.length} local paths, project links, and email contact.`)

for (const [route, heading, schemaType] of [
  ["biography", "Professional Biography", "ProfilePage"],
  ["blog/expiry-desk", "Why I Built Expiry Desk", "BlogPosting"],
]) {
  const page = readFileSync(path.join(out, route, "index.html"), "utf8")
  assert(page.includes(heading), "Missing page heading: " + route)
  assert(page.includes(schemaType), "Missing structured data: " + route)
  assert(html.includes(prefix + "/" + route + "/"), "Missing homepage link: " + route)
}
console.log("Biography and original article paths and structured data verified.")