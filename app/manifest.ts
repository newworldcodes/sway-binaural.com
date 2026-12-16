import type { MetadataRoute } from "next";
import { sway } from "./sway";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: sway.name,
		short_name: sway.name,
		description: sway.tagline,
		start_url: "/",
		display: "browser",
		background_color: "#ffffff",
		theme_color: "#ffffff",
		icons: [
			{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
			{ src: "/icon-512.png", sizes: "512x512", type: "image/png" },
		],
		related_applications: [
			{ platform: "itunes", url: sway.appStoreUrl },
			{ platform: "play", url: sway.googlePlayUrl, id: sway.googlePlayId },
		],
	};
}
