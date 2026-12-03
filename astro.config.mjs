// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://lesart-tools.github.io',
	base: '/docs',
	integrations: [
		starlight({
			title: 'Lesart-tools',
			// German at the root. English comes as `en: { label: 'English', lang: 'en' }`,
			// its pages under src/content/docs/en/, without moving a German page.
			defaultLocale: 'root',
			locales: {
				root: { label: 'Deutsch', lang: 'de' },
			},
			sidebar: [
				{
					label: 'Benutzen',
					// A part per program: TranscriptEnrich and noScribePlus come with their pages.
					items: [
						{
							label: 'Lesart',
							// The overview and the short path first, then in the order of the
							// work; the pages to look things up in last.
							items: [
								'benutzen/lesart',
								'benutzen/lesart/erste-schritte',
								'benutzen/lesart/installieren',
								'benutzen/lesart/projekt',
								'benutzen/lesart/fenster',
								'benutzen/lesart/korrigieren',
								'benutzen/lesart/deuten',
								'benutzen/lesart/codieren',
								'benutzen/lesart/ueberblick',
								'benutzen/lesart/sitzung',
								'benutzen/lesart/speichern',
								'benutzen/lesart/tasten',
								'benutzen/lesart/begriffe',
								// Where the pictures and clips come from, and their licence.
								'benutzen/lesart/beispielprojekt',
							],
						},
					],
				},
				// Reserved, added with their first page: „Sitzungsserver betreiben“
				// (betreiben/) and „Entwickeln“ (entwickeln/).
			],
			// Frames the pictures and clips, so a white crop stands apart from the page.
			customCss: ['./src/styles/bilder.css'],
			components: {
				Footer: './src/components/Footer.astro',
			},
		}),
	],
});
