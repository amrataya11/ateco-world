<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import landscape from './construction-landscape.png?w=640;960;1280;1672&format=avif;webp;png&as=picture';
	import portrait from './construction-portrait.png?w=360;480;720;941&format=avif;webp;png&as=picture';

	const formats = ['avif', 'webp', 'png'] as const;
</script>

<h1 class="relative isolate min-h-48 w-full flex-1">
	<span class="absolute inset-0 grid">
		<picture
			class="relative place-self-center after:absolute after:mix-blend-screen dark:after:hidden"
		>
			{#each formats as format (format)}
				<source
					media="(orientation: landscape)"
					type={'image/' + format}
					srcset={landscape.sources[format]}
					sizes="min(100vw, 178dvh)"
					width={landscape.img.w}
					height={landscape.img.h}
				/>
			{/each}
			{#each formats as format (format)}
				<source
					type={'image/' + format}
					srcset={portrait.sources[format]}
					sizes="min(100vw, 56.3dvh)"
					width={portrait.img.w}
					height={portrait.img.h}
				/>
			{/each}
			<img
				class="absolute inset-0 size-full object-contain dark:invert"
				src={portrait.img.src}
				width={portrait.img.w}
				height={portrait.img.h}
				alt={m.home_construction()}
				fetchpriority="high"
			/>
		</picture>
	</span>
</h1>

<style>
	span {
		container-type: size;
	}

	/* Keep the tint aligned with the logo even when the artwork is letterboxed. */
	picture {
		width: min(100cqw, calc(100cqh * 941 / 1672));
		aspect-ratio: 941 / 1672;
	}
	picture::after {
		background-color: var(--color-brand);
		inset: 9% 34% 72% 34%;
	}

	@media (orientation: landscape) {
		picture {
			width: min(100cqw, calc(100cqh * 1672 / 941));
			aspect-ratio: 1672 / 941;
		}
		picture::after {
			inset: 11% 75% 62% 10%;
		}
	}
</style>
