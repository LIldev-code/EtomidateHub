export const dynamic = "force-dynamic";

import { getStaticUrls, xmlResponse } from "@/lib/sitemapUrls";

export async function GET() {
  return xmlResponse(getStaticUrls());
}
