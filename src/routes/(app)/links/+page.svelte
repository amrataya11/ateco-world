<script lang="ts">
	import { salesUrl } from '#lib/site.js';
	import Seo from '#lib/components/Seo.svelte';
	import { m } from '#lib/paraglide/messages.js';

	const contacts = [
		{
			title: m.links_sales(),
			description: m.links_sales_description(),
			number: '+963 940 008 867',
			href: salesUrl
		},
		{
			title: m.links_service(),
			description: m.links_service_description(),
			number: '+963 940 008 871',
			href: 'https://wa.me/963940008871'
		}
	];

	const socialLinks = [
		{
			title: m.links_instagram(),
			description: m.links_updates(),
			href: 'https://www.instagram.com/ateco.world?gwpx=MW1wNmM2cW8wOWthZA==',
			icon: 'instagram'
		},
		{
			title: m.links_facebook(),
			description: m.common_connect(),
			href: 'https://www.facebook.com/share/1FRrKESGEw/',
			icon: 'facebook'
		}
	];
</script>

<Seo pageType="ContactPage" title={m.seo_links_title()} description={m.seo_links_description()} />

<div
	class="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-12"
>
	<!-- Background decoration -->
	<div
		class="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/4 blur-3xl"
	></div>

	<div
		class="pointer-events-none absolute -right-32 -bottom-40 h-96 w-96 rounded-full bg-primary/4 blur-3xl"
	></div>

	<!-- Main card -->
	<section
		class="relative w-full max-w-md overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_24px_80px] shadow-primary/10"
		aria-label={m.links_card()}
	>
		<div class="h-1.5 w-full bg-primary"></div>

		<div class="px-7 pt-8 pb-9 sm:px-10 sm:pt-10">
			<!-- Brand label -->
			<div class="flex justify-center">
				<span
					class="rounded-full border border-primary/10 bg-primary/4 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-primary rtl:tracking-normal"
				>
					{m.links_signage()}
				</span>
			</div>

			<!-- Ateco World identity -->
			<div class="mt-9 flex flex-col items-center text-center">
				<div class="flex h-36 w-36 items-center justify-center">
					<img
						src="/images/ateco-world-logo.png"
						alt={m.common_logo()}
						class="h-full w-full object-contain dark:rounded-full dark:bg-foreground dark:p-3"
						width="144"
						height="144"
						fetchpriority="high"
					/>
				</div>

				<h1 class="mt-5 text-3xl font-bold tracking-[0.13em] text-foreground rtl:tracking-normal">
					ATECO WORLD
				</h1>

				<div class="mt-4 h-0.75 w-10 rounded-full bg-primary"></div>

				<p class="mt-5 max-w-xs text-sm leading-7 text-muted-foreground">
					{m.common_distributor()}
				</p>

				<span
					class="mt-4 rounded-full border border-primary/10 bg-primary/4 px-4 py-2 text-[10px] font-semibold tracking-[0.12em] text-primary rtl:tracking-normal"
				>
					{m.common_badge()}
				</span>
			</div>

			<!-- Contact heading -->
			<div class="my-9 flex items-center gap-4">
				<div class="h-px flex-1 bg-border"></div>
				<span
					class="text-[9px] font-semibold tracking-[0.2em] text-muted-foreground rtl:tracking-normal"
				>
					{m.links_support()}
				</span>
				<div class="h-px flex-1 bg-border"></div>
			</div>

			<!-- WhatsApp contacts -->
			<div class="space-y-3">
				{#each contacts as contact (contact.href)}
					<!-- eslint-disable svelte/no-navigation-without-resolve -- External WhatsApp links -->
					<a
						href={contact.href}
						target="_blank"
						rel="noopener noreferrer"
						class="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 hover:border-primary/20 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-0.5"
					>
						<div
							class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366]"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="23"
								height="23"
								viewBox="0 0 24 24"
								fill="currentColor"
								aria-hidden="true"
							>
								<path
									d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.48 0 .13 5.35.13 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.46-8.42ZM12.06 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.45-9.91 9.92-9.91a9.85 9.85 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.92 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.05-.97-.28-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
								/>
							</svg>
						</div>

						<div class="min-w-0 flex-1">
							<span class="block text-sm font-semibold text-primary">
								{contact.title}
							</span>
							<span class="mt-1 block text-xs text-muted-foreground">
								{contact.description}
							</span>
							<span class="mt-1 block text-xs font-medium text-muted-foreground">
								<bdi dir="ltr">{contact.number}</bdi>
							</span>
						</div>

						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.8"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
							class="shrink-0 text-muted-foreground group-hover:text-primary motion-safe:transition motion-safe:ltr:group-hover:translate-x-1 rtl:rotate-180 motion-safe:rtl:group-hover:-translate-x-1"
						>
							<path d="M7 17 17 7" />
							<path d="M7 7h10v10" />
						</svg>
					</a>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				{/each}
			</div>

			<!-- Social media -->
			<div class="my-9 flex items-center gap-4">
				<div class="h-px flex-1 bg-border"></div>
				<span
					class="text-[9px] font-semibold tracking-[0.2em] text-muted-foreground rtl:tracking-normal"
				>
					{m.links_follow()}
				</span>
				<div class="h-px flex-1 bg-border"></div>
			</div>

			<div class="grid grid-cols-2 gap-3">
				{#each socialLinks as social (social.href)}
					<a
						href={social.href}
						target="_blank"
						rel="noopener noreferrer"
						class="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card px-3 py-5 text-center hover:border-primary/20 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1"
					>
						{#if social.icon === 'instagram'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="25"
								height="25"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="1.7"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
								class="text-primary motion-safe:transition-transform motion-safe:group-hover:scale-110"
							>
								<rect x="2" y="2" width="20" height="20" rx="5" />
								<circle cx="12" cy="12" r="4" />
								<circle cx="18" cy="6" r="0.7" fill="currentColor" />
							</svg>
						{:else}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="25"
								height="25"
								viewBox="0 0 24 24"
								fill="currentColor"
								aria-hidden="true"
								class="text-primary motion-safe:transition-transform motion-safe:group-hover:scale-110"
							>
								<path
									d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.4c0-3.03 1.79-4.72 4.54-4.72 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.31h3.32l-.53 3.49h-2.79V24C19.61 23.09 24 18.09 24 12.07Z"
								/>
							</svg>
						{/if}

						<div>
							<span class="block text-sm font-semibold text-primary">
								{social.title}
							</span>
							<span class="mt-1 block text-[10px] text-muted-foreground">
								{social.description}
							</span>
						</div>
					</a>
				{/each}
			</div>

			<!-- Footer -->
			<div class="mt-9 border-t border-border pt-6 text-center">
				<p class="text-[10px] tracking-wide text-muted-foreground rtl:tracking-normal">
					{m.common_copyright({ year: new Date().getFullYear() })}
				</p>
				<p class="mt-2 text-[10px] tracking-wide text-muted-foreground rtl:tracking-normal">
					{m.common_distributor()}
				</p>
			</div>
		</div>
	</section>
</div>
