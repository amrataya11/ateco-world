import { localizeHref, type Locale } from '#lib/paraglide/runtime.js';
import type { Path } from '$app/types';

export const origin = 'https://ateco-world.com';

export function localizedPath(path: string, locale: Locale) {
	return localizeHref(path, { locale }) as Path;
}

export function absoluteUrl(path: string, locale: Locale) {
	return new URL(localizedPath(path, locale), origin).href;
}

export const salesUrl = 'https://wa.me/963940008867';

export function jsonLdScript(schema: object) {
	const data = JSON.stringify(schema).replaceAll('<', '\\u003c');
	return `<script type="application/ld+json">${data}</script>`;
}
