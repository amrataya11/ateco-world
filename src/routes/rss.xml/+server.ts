import { m } from '#lib/paraglide/messages.js';
import { getLocale } from '#lib/paraglide/runtime.js';
import { questions } from '#lib/questions.js';
import { absoluteUrl } from '#lib/site.js';
import type { RequestHandler } from './$types';

export const prerender = true;

function escapeXml(value: string) {
	return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export const GET: RequestHandler = () => {
	const locale = getLocale();
	const home = absoluteUrl('/', locale);
	const items = questions()
		.map(
			({ id, question, answer }) => `<item>
<title>${escapeXml(question)}</title>
<link>${absoluteUrl('/links', locale)}</link>
<guid isPermaLink="false">${home}#${id}</guid>
<description>${escapeXml(answer)}</description>
</item>`
		)
		.join('\n');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Ateco World | ${escapeXml(m.questions_heading())}</title>
<link>${home}</link>
<atom:link href="${absoluteUrl('/rss.xml', locale)}" rel="self" type="application/rss+xml"/>
<language>${locale}</language>
<description>${escapeXml(m.seo_home_description())}</description>
${items}
</channel>
</rss>`,
		{ headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } }
	);
};
