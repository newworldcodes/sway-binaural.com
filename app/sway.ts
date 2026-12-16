/**
 * Everything the site says about the app. The page, llms.txt, manifest and
 * structured data all read from here. The same copy is on
 * newworld.codes/sway (app/products.ts there), so change both together.
 *
 * Describe the experience only. No conditions, treatment or outcome claims.
 */
export const SITE = "https://sway-binaural.com";
export const COMPANY_SITE = "https://newworld.codes";
export const LEGAL_NAME = "New World Code Ltd";
export const EMAIL = "hello@newworld.codes";

/** The one policy for the app, also given to the App Store and Google Play. */
export const PRIVACY_URL = `${COMPANY_SITE}/privacy#sway`;
export const TERMS_URL = `${COMPANY_SITE}/terms`;
export const SUPPORT_URL = `${COMPANY_SITE}/support`;

/** Shared recipes: a universal link, with the recipe after the #. */
export const RECIPE_URL = `${SITE}/r`;
/** The app's own scheme, for the "Open in Sway" button. */
export const APP_LINK = "swaybinaural://r";
/** Sends each phone to its own store. */
export const STORE_LINK = "https://sway-binaural.onelink.me/yJjq/rc9ctq07";

export const sway = {
	name: "Sway",
	tagline: "Bilateral light, soothing sound and breath, for when your body needs to settle.",
	headline: "For when your body won't settle.",
	subhead:
		"A slow light to follow, sound that moves with it and a breath to match. £4.99, once. No subscription, no account, no tracking.",
	summary:
		"Sway is a quiet place to slow down on iPhone, Apple Watch, Android and Wear OS. A soft light eases from side to side, a warm binaural drone hums beneath it, and a breath pacer slows you down, with every change fading in rather than snapping. Everything stays on your devices.",
	appStoreId: "6845481581",
	// No storefront in the path, so visitors land in their own country's store.
	appStoreUrl: "https://apps.apple.com/app/sway-bilateral-calm/id6845481581",
	googlePlayId: "codes.newworld.sway",
	googlePlayUrl: "https://play.google.com/store/apps/details?id=codes.newworld.sway",
	platforms: ["iPhone", "Apple Watch", "Android", "Wear OS"],
	price: { amount: "4.99", currency: "GBP", label: "£4.99" },
	requirements: [
		"iOS 18 or later",
		"watchOS 11 or later",
		"Android 11 or later",
		"Wear OS 3 or later",
	],
	screenshot: {
		src: "/header.jpg",
		alt: "Sway on Android and iPhone: the sound settings, the home screen with its pictures, and a session with a slowly opening mandala, on a dark night-blue background.",
	},
	features: [
		{
			title: "Bilateral light",
			headline: "A light to rest your eyes on.",
			body: "A soft glowing orb moves from side to side at the pace you set. Use sets to follow it for 30 to 60 seconds, let it fade, and tap to bring it back when you're ready.",
		},
		{
			title: "Sound that fits",
			headline: "Sound to sink into, in a key you choose.",
			body: "A warm drone, a deep bass note, overtones and a soft arpeggio that drifts from ear to ear in time with the light. Pick the key and mode you like. Headphones recommended.",
		},
		{
			title: "Breath pacer",
			headline: "A breath to follow, so you don't have to count.",
			body: "A gentle guide at around five and a half breaths a minute, on its own or inside a session.",
		},
		{
			title: "Pull me back",
			headline: "One tap to slow everything down.",
			body: "Pull me back gradually slows the light, lowers the sound and eases the breath pacer, all together. It's there for when you don't want to fiddle with settings.",
		},
		{
			title: "Pictures",
			headline: "Something slow to drift into.",
			body: "Put a picture behind the light: a fractal or a mandala that keeps slowly opening, a flower, or a soft aurora. Choose its colour, and how slowly the endless ones open. New in version 1.1.",
		},
		{
			title: "Keep and share",
			headline: "Keep the sessions that suit you.",
			body: "Save your light, sound and picture to come back to, or share them as a link. The link holds only the session's settings and its name, and nothing plays until the other person taps Begin. New in version 1.1.",
		},
		{
			title: "Gentle reminder",
			headline: "One quiet reminder a day, if you'd like it.",
			body: "Pick a time and Sway leaves a single silent notification. It's off unless you turn it on, and there are no streaks to keep up. New in version 1.1.",
		},
		{
			title: "On your wrist",
			headline: "A nudge from your watch, if you want one.",
			body: "Follow the light or the breath on Apple Watch or Wear OS. If you choose, Sway can notice when your heart rate rises while you're still and offer to slow things down. The thresholds are yours to set. It isn't health monitoring.",
		},
		{
			title: "No jolts",
			headline: "Nothing jolts you.",
			body: "Light, sound and breath all fade in and out. The one exception is flicker mode, which flashes by design and stays off unless you turn it on.",
		},
	],
	faqs: [
		{
			q: "What is Sway?",
			a: "Sway is an app for slowing down, on iPhone, Apple Watch, Android and Wear OS. It combines a slow side-to-side light, a soft layered sound and a breath pacer, which you can use together or on their own.",
		},
		{
			q: "Do I need headphones?",
			a: "They're recommended. Sway's binaural drone plays a slightly different tone in each ear, and the arpeggio moves between ears with the light, which only comes across fully on headphones.",
		},
		{
			q: "Does Sway work with Apple Health or Health Connect?",
			a: "Yes. With your permission it reads heart rate, heart rate variability, resting heart rate and respiratory rate from Apple Health on iPhone, or Health Connect on Android, to learn your resting range. It can also save your time as Mindful Minutes or mindfulness sessions. That data never leaves your devices.",
		},
		{
			q: "What is flicker mode?",
			a: "An optional mode that flashes the phone's light, for use through closed eyes, between 3 and 12 times a second. Flashing light can trigger seizures in people with photosensitive epilepsy, sometimes with no history of it. Don't use it if you or a close family member have had seizures, or if you're under 18. It is off by default, and the app asks you to confirm a safety notice before it appears. On Android it needs Android 13 or later and a phone whose light can dim.",
		},
		{
			q: "Can I share a session?",
			a: "Yes, from version 1.1. Keep your current light, sound and picture, then share them as a link. It opens in Sway on iPhone or Android, and plays over the other person's own settings, which come back when it ends. The link holds the session's settings and any name you gave it. Flicker mode is never part of a link.",
		},
		{
			q: "Is Sway on Android?",
			a: "Yes. Sway runs on Android phones and Wear OS watches, with the same light, sound, breath pacer and Pull me back as on iPhone and Apple Watch.",
		},
		{
			q: "Is Sway a treatment or a therapy?",
			a: "No. Sway is a personal wellbeing tool, not a medical device. It doesn't diagnose or treat anything and isn't a substitute for professional care.",
		},
	],
	privacy:
		"Sway collects no data. It has no account, no analytics and no network access, and the health data it reads from Apple Health or Health Connect never leaves your phone and watch.",
	/** When the page's content last changed (YYYY-MM-DD). */
	dateModified: "2026-12-16",
};
