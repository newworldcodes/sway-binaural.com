import { COMPANY_SITE, LEGAL_NAME, SITE, sway } from "./sway";

const publisher = {
	"@type": "Organization",
	"@id": `${COMPANY_SITE}/#organization`,
	name: "New World Code",
	legalName: LEGAL_NAME,
	url: COMPANY_SITE,
} as const;

export const website = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	"@id": `${SITE}/#website`,
	name: sway.name,
	url: SITE,
	inLanguage: "en-GB",
	publisher,
};

export const mobileApplication = {
	"@context": "https://schema.org",
	"@type": "MobileApplication",
	"@id": `${SITE}/#app`,
	name: sway.name,
	description: sway.summary,
	url: SITE,
	applicationCategory: "HealthApplication",
	operatingSystem: "iOS, watchOS, Android, Wear OS",
	softwareRequirements: sway.requirements.join(", "),
	screenshot: `${SITE}${sway.screenshot.src}`,
	offers: {
		"@type": "Offer",
		price: sway.price.amount,
		priceCurrency: sway.price.currency,
		url: sway.appStoreUrl,
		availability: "https://schema.org/InStock",
	},
	sameAs: [sway.appStoreUrl, sway.googlePlayUrl, `${COMPANY_SITE}/sway`],
	publisher,
	author: publisher,
};

export const faqPage = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	url: SITE,
	mainEntity: sway.faqs.map((faq) => ({
		"@type": "Question",
		name: faq.q,
		acceptedAnswer: { "@type": "Answer", text: faq.a },
	})),
};

/** A stable, readable id for a heading, so a passage can be linked to. */
export function anchorId(text: string) {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
}

export function jsonLdProps(data: unknown) {
	return {
		type: "application/ld+json",
		dangerouslySetInnerHTML: { __html: JSON.stringify(data) },
	} as const;
}
