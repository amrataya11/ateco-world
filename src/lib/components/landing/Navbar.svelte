<script lang="ts">
	import SiteControls from '#lib/components/app/SiteControls.svelte';
	import { asset, resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { localizedPath } from '#lib/site.js';
	import { page } from '$app/state';

	const navigation = [
		{ label: m.nav_home(), href: '/', id: '/' },
		{ label: m.nav_links(), href: '/links', id: '/(app)/links' }
	] as const;

	let menuOpen = $state(false);

	const isActive = (id: string) => page.route.id === id;
</script>

<header class="site-header">
	<div class="header-container">
		<!-- Brand -->
		<a href={resolve(localizedPath('/', getLocale()))} class="brand" aria-label={m.nav_brand()}>
			<img
				class="dark:rounded-full dark:bg-foreground dark:p-1"
				src={asset('images/ateco-world-logo.png')}
				alt=""
				width="44"
				height="44"
			/>

			<span class="brand-name">
				ATECO <span>WORLD</span>
			</span>
		</a>

		<!-- Desktop navigation -->
		<nav class="desktop-nav" aria-label={m.nav_main()}>
			{#each navigation as item (item.href)}
				<a
					href={resolve(localizedPath(item.href, getLocale()))}
					class={{ active: isActive(item.id) }}
					aria-current={isActive(item.id) ? 'page' : undefined}
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<div class="ms-auto"><SiteControls /></div>
		<!-- Contact action -->
		<a href={resolve(localizedPath('/links', getLocale()))} class="contact-button">
			<span>{m.common_connect()}</span>
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.8"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M7 17 17 7" />
				<path d="M7 7h10v10" />
			</svg>
		</a>

		<!-- Mobile menu toggle -->
		<button
			class="menu-toggle"
			type="button"
			aria-label={menuOpen ? m.nav_close() : m.nav_open()}
			aria-expanded={menuOpen}
			aria-controls="mobile-navigation"
			onclick={() => (menuOpen = !menuOpen)}
		>
			{#if menuOpen}
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="m18 6-12 12M6 6l12 12" />
				</svg>
			{:else}
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M4 7h16M4 12h16M4 17h16" />
				</svg>
			{/if}
		</button>
	</div>

	<!-- Mobile navigation -->
	{#if menuOpen}
		<nav id="mobile-navigation" class="mobile-nav" aria-label={m.nav_mobile()}>
			{#each navigation as item (item.href)}
				<a
					href={resolve(localizedPath(item.href, getLocale()))}
					class={{ active: isActive(item.id) }}
					aria-current={isActive(item.id) ? 'page' : undefined}
					onclick={() => (menuOpen = false)}
				>
					{item.label}
				</a>
			{/each}
		</nav>
	{/if}
</header>

<style>
	@media (max-width: 570px) {
		.header-container .contact-button {
			display: none;
		}
	}
	@media (max-width: 400px) {
		.header-container .brand-name {
			display: none;
		}
	}
	.site-header {
		position: relative;
		z-index: 50;
		width: 100%;
		background: var(--card);
		border-bottom: 1px solid var(--border);
	}

	.header-container {
		max-width: 1200px;
		min-height: 82px;
		margin: 0 auto;
		padding: 0 32px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 32px;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 11px;
		text-decoration: none;
		flex-shrink: 0;
	}

	.brand img {
		width: 44px;
		height: 44px;
		object-fit: contain;
	}

	.brand-name {
		color: var(--primary);
		font-size: 17px;
		font-weight: 800;
		letter-spacing: 0.11em;
		white-space: nowrap;
	}

	.brand-name span {
		font-weight: 400;
	}

	.desktop-nav {
		display: flex;
		align-items: center;
		gap: 36px;
	}

	.desktop-nav a,
	.mobile-nav a {
		position: relative;
		color: var(--muted-foreground);
		font-size: 13px;
		font-weight: 600;
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.desktop-nav a::after {
		position: absolute;
		right: 0;
		bottom: -9px;
		left: 0;
		height: 2px;
		background: var(--primary);
		content: '';
		transform: scaleX(0);
		transform-origin: center;
		transition: transform 0.2s ease;
	}

	.desktop-nav a:hover,
	.desktop-nav a.active,
	.mobile-nav a:hover,
	.mobile-nav a.active {
		color: var(--primary);
	}

	.desktop-nav a.active::after,
	.desktop-nav a:hover::after {
		transform: scaleX(1);
	}

	.contact-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 10px;
		padding: 12px 17px;
		border-radius: 9px;
		background: var(--primary);
		color: var(--primary-foreground);
		font-size: 12px;
		font-weight: 600;
		text-decoration: none;
		transition:
			background-color 0.2s ease,
			transform 0.2s ease;
		white-space: nowrap;
	}

	.contact-button:hover {
		background: var(--color-brand-hover);
		color: var(--primary-foreground);
		@media (prefers-reduced-motion: no-preference) {
			transform: translateY(-2px);
		}
	}

	.contact-button svg {
		width: 16px;
		height: 16px;
	}

	.menu-toggle {
		display: none;
		width: 42px;
		height: 42px;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--border);
		border-radius: 9px;
		background: var(--card);
		color: var(--primary);
		cursor: pointer;
	}

	.menu-toggle svg {
		width: 21px;
		height: 21px;
	}

	.mobile-nav {
		display: flex;
		flex-direction: column;
		gap: 0;
		padding: 8px 24px 20px;
		border-top: 1px solid var(--border);
		background: var(--card);
	}

	.mobile-nav a {
		padding: 14px 4px;
		border-bottom: 1px solid var(--border);
	}

	@media (max-width: 880px) {
		.header-container {
			min-height: 72px;
			padding: 0 20px;
			gap: 12px;
		}

		.desktop-nav {
			display: none;
		}

		.contact-button {
			margin-inline-start: 0;
			padding: 11px 12px;
		}

		.menu-toggle {
			display: inline-flex;
		}
	}

	@media (max-width: 420px) {
		.brand {
			gap: 7px;
		}

		.brand img {
			width: 36px;
			height: 36px;
		}

		.brand-name {
			font-size: 13px;
			letter-spacing: 0.07em;
		}

		.contact-button {
			font-size: 11px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		* {
			transition-duration: 0.01ms !important;
		}
	}
</style>
