import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.bastian-bichler.dev',
  output: 'static',
  // Codeblöcke im Blog: je ein Farbschema für hell und dunkel, umgeschaltet per CSS.
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
  // Die früheren Projektseiten sind in die Startseite aufgegangen.
  redirects: {
    '/de/projects': '/de/#projekte',
    '/en/projects': '/en/#projects',
  },
});
