export const dynamic = "force-dynamic";

import { getProductUrls, xmlResponse } from "@/lib/sitemapUrls";

export async function GET() {
  return xmlResponse(await getProductUrls());
}
