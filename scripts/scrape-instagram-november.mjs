import { writeFile } from "node:fs/promises";

const codes = `
DgYpGPVgOBX DgX_5tXCNbV DgXdkB4AU5S DgVGfxfEctG
DgS2YPNoJGU DgSTx_zEW86 DgSGQyLh2_p DgQ6wuWBqNY DgQqEBuk8_M
DgQfPkwjXkS DgQKoyUjSd2 DgPhc3DiKT3 DgOV6crln-W DgNstX9AfAa
DgNKY-njOmh DgM8puvBY2e DgLxJPtDXXZ DgLH6rqD_ll DgKlmGvDwC3
DgKX22XCiHj DgJMUGdjelf DgI3t7CklGx DgIjJapAlnm DgIOl1aCZK-
DgH96emjt3O DgGnit1iKJJ DgGS-g2jjCc DgF-UmGgkgZ DgFpvDHj3RN
DgFcEcZBYi7 DgECum0iqvh DgBd8tFBQbz DgA7nU2GdHO DgAp5BJEZeU
DgAiBrokaPf DgAaKfYEcBz Df-5O1mhybp Df-kiqIjZUc Df-W3BHDFdv
Df-HT_kzRGT Df9uAtuID9p Df8UWjajRdv Df7t-gGo_CQ Df7Iz_xgR6t
Df5orYzjNr4 Df5GbsSTw6m Df4kBJyiqZw Df3D4gUCpDV Df2hk8cghqt
Df1_N_lD8hm Df0fF19ASfw Df0KfgNjzGX Dfz8xX0kX97 Dfzadj7jVm7
Dfv0QtnjlnD DfumHM6k5qH DfswvwOhLch Dfsfue5o2Vu DfrsH3aB7Ve
DfqL63UFK7g Dfp5vi4o4IJ DfpwcMbDW6P DfpR_V-Ccgq DfnnIbloYL0
DfnEyTtDvAs DfmdRGBCars DflCVYKDWxl Dfkf_nZER5- Dfj9q73D5qD
Dfidh72gHrA DfiJjeFkhdG Dfh7NIOgTUY DfhY3VijENb Dfe-Wu3hR67
Dfda05GCQ2A DfdCLbST9SB DfcnZhekUAk Dfchm2BEVVj DfavKnrgfBI
Dfad_TCCG-w DfaM1CuATLo DfZqfvMGsnG DfYKWYhlDnZ DfX1yyqBVnL
DfXrPKSifRq DfXFsxUBDft DfVllHfBIJ3 DfVQ9AED_-J DfU8XUrhcbn
DfUur-NjePc DfUZIEQie1M DfSsKyyjklA DfSXkHhIHB0 DfR8GGeGJg3
DfQi3cyEvpm DfQOOUzk3TL DfP5p_eiCtP DfPX4D9oMcd DfNASzRB_zK
`.trim().split(/\s+/);

const decode = (value) => value
  .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
  .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
  .replace(/&quot;/g, '"')
  .replace(/&#x27;/g, "'")
  .replace(/&#39;/g, "'")
  .replace(/&amp;/g, "&")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">");

const readMeta = (html, property) => {
  const escaped = property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(new RegExp(`<meta[^>]+(?:property|name)="${escaped}"[^>]+content="([^"]*)"[^>]*>`, "i"));
  return match ? decode(match[1]) : "";
};

const scrape = async (code, index) => {
  const url = `https://www.instagram.com/p/${code}/`;
  const response = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" } });
  if (!response.ok) throw new Error(`${code}: HTTP ${response.status}`);
  const html = await response.text();
  const title = readMeta(html, "og:title");
  const description = readMeta(html, "og:description");
  const image = readMeta(html, "og:image");
  const canonical = readMeta(html, "og:url") || url;
  if (!title || !description || !image) throw new Error(`${code}: missing metadata`);
  console.log(`[${index + 1}/${codes.length}] ${code}`);
  return { code, url: canonical, title, description, image };
};

const results = [];
for (let index = 0; index < codes.length; index += 8) {
  results.push(...await Promise.all(codes.slice(index, index + 8).map((code, offset) => scrape(code, index + offset))));
}

await writeFile(process.argv[2] || "noviembre-instagram-fuentes.json", `${JSON.stringify(results, null, 2)}\n`);
console.log(`Captured ${results.length} official Instagram posts.`);
