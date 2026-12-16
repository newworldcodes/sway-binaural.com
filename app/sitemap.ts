import type { MetadataRoute } from "next";
import { SITE, sway } from "./sway";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
	return [{ url: SITE, lastModified: sway.dateModified, changeFrequency: "monthly", priority: 1 }];
}
