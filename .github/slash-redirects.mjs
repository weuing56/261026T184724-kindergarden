// After the Quartz build: make "/note/" work as well as "/note".
// For every note page x.html without a folder page of its own, writes x/index.html that forwards to ../x
// Usage: node slash-redirects.mjs <public folder> [only paths containing this text]
import fs from "node:fs"
import path from "node:path"
const [root, only = ""] = process.argv.slice(2)
const skip = /^(index|404|google[0-9a-f]+)\.html$/
let made = 0
for (const f of fs.readdirSync(root, { recursive: true })) {
  if (!f.endsWith(".html") || skip.test(path.basename(f)) || !f.includes(only)) continue
  const dir = path.join(root, f.slice(0, -5))
  const out = path.join(dir, "index.html")
  if (fs.existsSync(out)) continue
  const to = "../" + encodeURIComponent(path.basename(f, ".html"))
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(
    out,
    `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Redirecting</title><link rel="canonical" href="${to}">` +
      `<script>location.replace("${to}" + location.search + location.hash)</script>` +
      `<meta http-equiv="refresh" content="1; url=${to}"></head><body><a href="${to}">Continue</a></body></html>\n`,
  )
  made++
}
console.log(`slash redirects written: ${made}`)
