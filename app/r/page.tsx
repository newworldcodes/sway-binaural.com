import type { Metadata } from "next";
import { RECIPE_URL, STORE_LINK } from "../sway";
import OpenInSway from "./open-in-sway";

const title = "A Sway recipe, shared with you";
const description = "Open this link on a phone with Sway to use the recipe.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: RECIPE_URL },
	openGraph: { title, description, url: RECIPE_URL },
	twitter: { card: "summary_large_image", title, description },
	robots: { index: false },
	// Safari's app banner can't carry the recipe, so it would open Sway without it.
	itunes: null,
};

/** A shared recipe, for when the phone doesn't hand the link to the app. */
export default function Recipe() {
	return (
		<main className="mx-auto w-full max-w-[1440px] px-4 md:px-12">
			<section className="flex max-w-[900px] flex-col gap-5 py-10 md:gap-6 md:pb-20 md:pt-24">
				<h1 className="type-display-md md:type-display-lg text-pretty text-fg">
					Someone shared a Sway recipe with you.
				</h1>
				<p className="type-title max-w-[620px] leading-[1.5] text-muted">
					Open it in Sway on your phone. If you don&apos;t have Sway yet, get it first, then
					come back to this link.
				</p>
				<div className="flex flex-col gap-2.5 md:flex-row md:gap-3">
					<OpenInSway />
					<a
						href={STORE_LINK}
						className="type-label flex h-12 items-center justify-center rounded-md border border-border-strong px-5 text-fg transition-colors hover:bg-surface"
					>
						Get Sway
					</a>
				</div>
			</section>
		</main>
	);
}
