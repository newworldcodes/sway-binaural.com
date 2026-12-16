import type { Metadata } from "next";
import StoreBadges from "../store-badges";
import { OPEN_URL } from "../sway";

export const metadata: Metadata = {
	title: "Open Sway",
	alternates: { canonical: OPEN_URL },
	robots: { index: false },
};

/**
 * Where a universal link lands when the phone doesn't hand it to the app.
 * See "Universal links" in the README.
 */
export default function Open() {
	return (
		<main className="mx-auto w-full max-w-[1440px] px-4 md:px-12">
			<section className="flex max-w-[900px] flex-col gap-5 py-10 md:gap-6 md:pb-20 md:pt-24">
				<h1 className="type-display-md md:type-display-lg text-pretty text-fg">
					This link opens Sway.
				</h1>
				<p className="type-title max-w-[620px] leading-[1.5] text-muted">
					If you already have it, open Sway from your home screen. If you don&apos;t, you can
					get it here.
				</p>
				<StoreBadges />
			</section>
		</main>
	);
}
