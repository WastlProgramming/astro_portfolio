import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.bastian-bichler.dev',
  output: 'static',
  // Astro 7 entfernt sonst Leerraum zwischen Elementen wie in JSX ('jsx'). Das Markup verlässt
  // sich an einigen Stellen auf Leerzeichen zwischen Inline-Elementen.
  compressHTML: true,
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
