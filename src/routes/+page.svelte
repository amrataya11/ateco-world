<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import SiteControls from '#lib/components/app/SiteControls.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { localizedPath } from '#lib/site.js';
	import Hero from './_home/Hero.svelte';
</script>

<Seo title={m.seo_home_title()} description={m.seo_home_description()} />

<main class="flex min-h-dvh flex-col items-center bg-white dark:bg-black">
	<Hero />
	<div class="actions">
		<div class="flex flex-wrap items-center justify-center gap-1 rounded-3xl bg-card p-1">
			<Button
				href={resolve(localizedPath('/links', getLocale()))}
				size="lg"
				class="h-auto min-h-11 rounded-full px-6 whitespace-normal motion-reduce:transition-none"
			>
				{m.common_connect()}
				<ArrowRight aria-hidden="true" class="rtl:rotate-180" />
			</Button>
			<SiteControls />
		</div>
	</div>
</main>

<style>
	.actions {
		padding: 0.5rem 1rem max(1rem, env(safe-area-inset-bottom));
	}
</style>
