import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { jsonLdProps, website } from "./structured-data";
import {
	COMPANY_SITE,
	EMAIL,
	LEGAL_NAME,
	OPEN_URL,
	PRIVACY_URL,
	SITE,
	SUPPORT_URL,
	TERMS_URL,
	sway,
} from "./sway";
import ThemeToggle from "./theme-toggle";
import "./globals.css";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
	variable: "--font-jetbrains-mono",
	subsets: ["latin"],
});

// Applies a stored theme choice before first paint. Anything other than an
// explicit choice falls through to the prefers-color-scheme media query.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light"){document.documentElement.dataset.theme=t}}catch(e){}`;

const title = `${sway.name}: ${sway.tagline.replace(/\.$/, "")}`;

export const metadata: Metadata = {
	title: { default: title, template: `%s | ${sway.name}` },
	description: sway.summary,
	metadataBase: new URL(SITE),
	applicationName: sway.name,
	openGraph: {
		type: "website",
		locale: "en_GB",
		url: SITE,
		siteName: sway.name,
		title,
		description: sway.summary,
	},
	twitter: { card: "summary_large_image", title, description: sway.summary },
	alternates: { canonical: SITE },
	// Safari's Smart App Banner.
	itunes: { appId: sway.appStoreId, appArgument: OPEN_URL },
	authors: [{ name: LEGAL_NAME, url: COMPANY_SITE }],
	creator: LEGAL_NAME,
	publisher: LEGAL_NAME,
	robots: { index: true, follow: true },
};

// Matches the painted ground in each theme, so the browser chrome agrees.
export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
	],
};

const navLink =
	"type-label whitespace-nowrap text-fg underline decoration-border-strong decoration-[1.5px] underline-offset-[6px] transition-colors hover:decoration-accent";
const footerLink =
	"type-body text-fg underline decoration-transparent underline-offset-4 transition-colors hover:decoration-accent";

function Wordmark() {
	return (
		<>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img src="/icon.svg" alt="" width={28} height={28} />
			<span className="text-[17px] font-extrabold leading-none tracking-[-0.6px] md:text-[19px]">
				{sway.name}
			</span>
		</>
	);
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en-GB" suppressHydrationWarning>
			<body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
				<script {...jsonLdProps(website)} />
				<a href="#main-content" className="skip-to-content">
					Skip to content
				</a>
				<div className="flex min-h-screen flex-col overflow-x-hidden bg-bg font-sans">
					<header className="border-b border-border bg-bg">
						<div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between px-4 md:h-18 md:px-12">
							<div className="flex items-center gap-8">
								<Link href="/" className="flex items-center gap-2.5 text-fg">
									<Wordmark />
								</Link>
								<nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
									<Link href="/#features" className={navLink}>
										What you get
									</Link>
									<Link href="/#questions" className={navLink}>
										Questions
									</Link>
									<a href={SUPPORT_URL} className={navLink}>
										Support
									</a>
								</nav>
							</div>

							<div className="flex items-center gap-2 md:gap-4">
								<ThemeToggle />
								<Link
									href="/#download"
									className="type-label flex h-11 items-center whitespace-nowrap rounded-md bg-accent px-3.5 text-accent-fg transition hover:brightness-105 active:brightness-95"
								>
									Get Sway
								</Link>
							</div>
						</div>
					</header>

					<div id="main-content" className="flex-1">
						{children}
					</div>

					<footer aria-label="Site footer" className="border-t border-border">
						<div className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 py-10 md:grid-cols-[minmax(0,1fr)_160px_160px_160px] md:gap-8 md:px-12 md:py-12">
							<div className="flex flex-col gap-3">
								<div className="flex items-center gap-2.5 text-fg">
									<Wordmark />
								</div>
								<p className="type-micro-sm text-muted">{LEGAL_NAME} · United Kingdom</p>
							</div>

							<div className="flex flex-col gap-3">
								<h2 className="type-micro-sm text-muted">Download</h2>
								<a href={sway.appStoreUrl} className={footerLink}>
									App Store
								</a>
								<a href={sway.googlePlayUrl} className={footerLink}>
									Google Play
								</a>
							</div>

							<div className="flex flex-col gap-3">
								<h2 className="type-micro-sm text-muted">Legal</h2>
								<a href={PRIVACY_URL} className={footerLink}>
									Privacy policy
								</a>
								<a href={TERMS_URL} className={footerLink}>
									Terms of use
								</a>
							</div>

							<div className="flex flex-col gap-3">
								<h2 className="type-micro-sm text-muted">Contact</h2>
								<a href={SUPPORT_URL} className={footerLink}>
									Support
								</a>
								<a href={`mailto:${EMAIL}?subject=Sway`} className={footerLink}>
									Email me
								</a>
								<a href={COMPANY_SITE} className={footerLink}>
									New World Code
								</a>
							</div>
						</div>
					</footer>
				</div>
			</body>
		</html>
	);
}
