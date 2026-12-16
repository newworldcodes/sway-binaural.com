import { ogImage } from "./og";
import { sway } from "./sway";

export const dynamic = "force-static";
export const alt = `${sway.name}: ${sway.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
	return ogImage({
		eyebrow: `${sway.name} · ${sway.platforms.join(" · ")}`,
		title: sway.headline,
		accent: "#a8c7b8",
	});
}
