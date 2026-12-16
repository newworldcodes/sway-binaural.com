import { sway } from "./sway";

const badges = [
	{ href: sway.appStoreUrl, src: "/app-store.png", alt: "Download Sway on the App Store" },
	{ href: sway.googlePlayUrl, src: "/badge-google-play.png", alt: "Get Sway on Google Play" },
];

export default function StoreBadges() {
	return (
		<div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
			{badges.map((b) => (
				<a
					key={b.href}
					href={b.href}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex transition-opacity hover:opacity-80"
				>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src={b.src} alt={b.alt} className="h-12 w-auto" />
				</a>
			))}
		</div>
	);
}
