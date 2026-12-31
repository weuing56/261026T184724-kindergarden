// Google often reports "Couldn't fetch" for sitemap.xml on github.io although the file is fine.
// Publish the same list under two more names: sitemap.txt (plain list) and pages-list.xml (exact copy).
import fs from "node:fs"
import path from "node:path"
const root = process.argv[2]
const xml = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8")
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim().replaceAll("&amp;", "&"))
if (!urls.length) throw new Error("no addresses found in sitemap.xml")
fs.writeFileSync(path.join(root, "sitemap.txt"), urls.join("\n") + "\n")
fs.writeFileSync(path.join(root, "pages-list.xml"), xml)
console.log(`extra sitemaps written: ${urls.length} addresses`)
