export const dynamic = "force-dynamic";

import { getStaticUrls, getProductUrls } from "@/lib/sitemapUrls";

export default async function sitemap() {
  return [...getStaticUrls(), ...(await getProductUrls())];
}
