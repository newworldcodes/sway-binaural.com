"use client";

import { useSyncExternalStore } from "react";
import { APP_LINK } from "../sway";

function subscribe(onChange: () => void) {
	window.addEventListener("hashchange", onChange);
	return () => window.removeEventListener("hashchange", onChange);
}

/**
 * Hands the recipe after the # to the app, exactly as it arrived. It's opaque
 * here: never parse it, log it, send it anywhere or move it into a query string.
 */
export default function OpenInSway() {
	const recipe = useSyncExternalStore(
		subscribe,
		() => window.location.hash,
		() => "",
	);

	return (
		<a
			href={`${APP_LINK}${recipe}`}
			className="type-label flex h-12 items-center justify-center rounded-md bg-accent px-5 text-accent-fg transition hover:brightness-105 active:brightness-95"
		>
			Open in Sway
		</a>
	);
}
