import { EMAIL, LEGAL_NAME, PRIVACY_URL, SITE, SUPPORT_URL, TERMS_URL, sway } from "../sway";

export const dynamic = "force-static";

// A plain-text map of the site for answer engines (llmstxt.org).
export function GET() {
	const body = `# ${sway.name}

> ${sway.summary}
> Made by ${LEGAL_NAME}, United Kingdom. Contact: ${EMAIL}

## Facts

- Platforms: ${sway.platforms.join(", ")}. Needs ${sway.requirements.join(", ")}.
- Price: ${sway.price.label} in the UK, paid once. No subscription.
- Privacy: ${sway.privacy}
- App Store: ${sway.appStoreUrl}
- Google Play: ${sway.googlePlayUrl}

## Features

${sway.features.map((f) => `- ${f.title}: ${f.body}`).join("\n")}

## Questions

${sway.faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Pages

- [Home](${SITE})
- [Privacy policy](${PRIVACY_URL})
- [Terms of use](${TERMS_URL})
- [Support](${SUPPORT_URL})
`;
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
