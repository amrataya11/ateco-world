<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { baseLocale, getLocale, locales } from '#lib/paraglide/runtime.js';
	import { absoluteUrl, localizedPath, origin, jsonLdScript } from '#lib/site.js';

	let {
		title,
		description,
		pageType = 'WebPage'
	}: { title: string; description: string; pageType?: 'WebPage' | 'ContactPage' } = $props();
	const canonical = $derived(absoluteUrl(page.url.pathname, getLocale()));
	const image = new URL('/images/ateco-world-logo.png', origin).href;
	const organization = origin + '/#organization';
	const website = origin + '/#website';
	const schema = $derived({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				'@id': organization,
				name: 'Ateco World',
				url: origin + '/',
				logo: image,
				areaServed: 'Syria'
			},
			{
				'@type': 'WebSite',
				'@id': website,
				name: 'Ateco World',
				url: origin + '/',
				publisher: { '@id': organization },
				inLanguage: locales
			},
			{
				'@type': pageType,
				'@id': canonical + '#page',
				url: canonical,
				name: title,
				description,
				inLanguage: getLocale(),
				isPartOf: { '@id': website },
				about: { '@id': organization },
				mainEntity: { '@id': organization }
			}
		]
	});
</script>

<svelte:head>
	<link
		rel="alternate"
		type="application/rss+xml"
		title="Ateco World RSS"
		href={resolve(localizedPath('/rss.xml', getLocale()))}
	/>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- jsonLdScript escapes all tag openers in the data -->
	{@html jsonLdScript(schema)}
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#each locales as locale (locale)}
		<link rel="alternate" hreflang={locale} href={absoluteUrl(page.url.pathname, locale)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={absoluteUrl(page.url.pathname, baseLocale)} />
	<meta property="og:site_name" content="Ateco World" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={canonical} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={image} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
</svelte:head>
