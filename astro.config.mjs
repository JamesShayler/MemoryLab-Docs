// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightLinksValidator from 'starlight-links-validator';

const planned = { badge: { text: 'Planned', variant: /** @type {const} */ ('caution') } };

/**
 * @param {string} slug
 */
const soon = (slug) => ({ slug, ...planned });

export default defineConfig({
	// Required for canonical URLs, social metadata and the sitemap.
	site: 'https://docs.sharlab.cc',
	integrations: [
		starlight({
			title: 'SHARLAB MemoryLab',
			description:
				'Documentation for SHARLAB MemoryLab, a Windows tool for application development, debugging, research and authorised testing.',
			logo: { src: './src/assets/mark.svg', alt: '' },
			favicon: '/favicon.svg',
			// The application repository is private, so only the public docs repository is linked.
			social: [
				{ icon: 'github', label: 'Documentation on GitHub', href: 'https://github.com/JamesShayler/MemoryLab-Docs' },
			],
			editLink: { baseUrl: 'https://github.com/JamesShayler/MemoryLab-Docs/edit/main/' },
			customCss: ['./src/styles/custom.css'],
			components: {
				// Adds breadcrumbs above the page title.
				PageTitle: './src/components/PageTitle.astro',
			},
			plugins: [starlightLinksValidator()],
			sidebar: [
				{
					label: 'Getting started',
					items: [
						{ slug: 'getting-started/introduction' },
						{ slug: 'getting-started/install' },
						{ slug: 'getting-started/installation' },
						{ slug: 'getting-started/first-launch' },
						{ slug: 'getting-started/interface' },
						{ slug: 'getting-started/first-memory-scan' },
							{ slug: 'getting-started/first-memory-edit' },
						{ slug: 'getting-started/first-pointer' },
					],
				},
				{
					label: 'User guide',
					items: [
						{ slug: 'user-guide/process-explorer' },
						{ slug: 'user-guide/memory-scanner' },
						{ slug: 'user-guide/memory-editor' },
						{ slug: 'user-guide/keep-after-closing' },
						{ slug: 'user-guide/pointers' },
						{ slug: 'user-guide/workspaces' },
						{ slug: 'user-guide/runtime-tools' },
						{ slug: 'user-guide/debugger' },
					],
				},
				{
					label: 'Concepts',
					items: [
						{ slug: 'concepts/application-memory' },
						{ slug: 'concepts/addresses' },
						{ slug: 'concepts/data-types' },
						{ slug: 'concepts/memory-regions' },
						{ slug: 'concepts/scan-results' },
					],
				},
				{
					label: 'Advanced',
					items: [
						{ slug: 'advanced/advanced-scanning' },
						{ slug: 'advanced/debugging-workflows' },
						{ slug: 'advanced/performance' },
						soon('advanced/custom-layouts'),
						{ slug: 'advanced/troubleshooting' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ slug: 'reference/keyboard-shortcuts' },
						{ slug: 'reference/settings' },
						{ slug: 'reference/error-codes' },
						{ slug: 'reference/compatibility' },
						{ slug: 'reference/glossary' },
					],
				},
				{
					label: 'Developer',
					items: [
						{ slug: 'developer/architecture' },
						{ slug: 'developer/native-engine' },
						{ slug: 'developer/ipc-protocol' },
						soon('developer/plugin-api'),
						{ slug: 'developer/building' },
						{ slug: 'developer/contributing' },
					],
				},
				{
					label: 'Releases',
					items: [
						{ slug: 'releases/changelog' },
						{ slug: 'releases/release-notes' },
						{ slug: 'releases/known-issues' },
						{ slug: 'releases/compatibility' },
						{ slug: 'releases/documentation-versions' },
					],
				},
			],
		}),
	],
});
