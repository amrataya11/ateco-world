<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { localizedPath } from '#lib/site.js';
	import type { LayoutProps } from './$types';
	import { ModeWatcher } from 'mode-watcher';
	import './layout.css';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<meta name="theme-color" content="#23324F" />
	<link rel="icon" type="image/png" href={asset('images/favicon-96x96.png')} sizes="96x96" />
	<link rel="icon" type="image/svg+xml" href={asset('images/favicon.svg')} />
	<link rel="shortcut icon" href={asset('images/favicon.ico')} />
	<link rel="apple-touch-icon" sizes="180x180" href={asset('images/apple-touch-icon.png')} />
	<meta name="apple-mobile-web-app-title" content="Ateco World" />
	<meta name="mobile-web-app-capable" content="yes" />
	<meta name="apple-mobile-web-app-capable" content="yes" />
	<link rel="manifest" href={resolve(localizedPath('/manifest.json', getLocale()))} />
</svelte:head>

<ModeWatcher synchronousModeChanges />
{@render children()}
