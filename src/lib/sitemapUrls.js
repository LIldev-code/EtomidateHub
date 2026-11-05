import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";

export const BASE_URL = "https://www.etomidatehub.com";

export function getStaticUrls() {
  const now = new Date();
  return [
    { url: BASE_URL, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE_URL}/shop`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/lab-verification`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}

export async function getProductUrls() {
  try {
    await dbConnect();
    const products = await Product.find({}).lean();
    return products.map((p) => ({
      url: `${BASE_URL}/shop/${p.slug}`,
      lastModified: p.updatedAt || new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));
  } catch {
    // DB unavailable during build — skip product URLs
    return [];
  }
}

export function toXml(urls) {
  const items = urls
    .map(
      (u) => `  <url>
    <loc>${u.url}</loc>
    <lastmod>${new Date(u.lastModified).toISOString()}</lastmod>
    <changefreq>${u.changeFrequency}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>`;
}

export function xmlResponse(urls) {
  return new Response(toXml(urls), {
    headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
  });
}
