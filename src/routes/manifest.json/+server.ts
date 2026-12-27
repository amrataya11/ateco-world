import { m } from '#lib/paraglide/messages.js';
import { getLocale, getTextDirection } from '#lib/paraglide/runtime.js';
import { localizedPath } from '#lib/site.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	const locale = getLocale();
	const icons = [192, 512].map((size) => ({
		src: `/images/web-app-manifest-${size}x${size}.png`,
		sizes: `${size}x${size}`,
		type: 'image/png',
		purpose: 'any maskable'
	}));

	return Response.json(
		{
			id: '/',
			name: 'Ateco World',
			short_name: 'Ateco World',
			description: m.app_description(),
			lang: locale,
			dir: getTextDirection(locale),
			start_url: localizedPath('/', locale),
			scope: '/',
			display: 'standalone',
			theme_color: '#23324F',
			background_color: '#FFFFFF',
			icons,
			shortcuts: [
				{
					name: m.common_connect(),
					url: localizedPath('/links', locale),
					icons: [icons[0]]
				}
			]
		},
		{ headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } }
	);
};
