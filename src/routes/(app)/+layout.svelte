<script lang="ts">
	import Navbar from '#lib/components/landing/Navbar.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<a
	href="#main"
	class="sr-only focus:not-sr-only focus:absolute focus:inset-s-4 focus:top-4 focus:z-60 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
>
	{m.nav_skip_to_content()}
</a>
<Navbar />
<main id="main" tabindex="-1">
	{@render children()}
</main>
