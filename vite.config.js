import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Social sharing apps need absolute URLs, so these tags are added when VITE_SITE_URL is set.
const socialTags = (siteUrl) => ({
  name: 'social-tags',
  transformIndexHtml: () =>
    siteUrl
      ? [['og:url', `${siteUrl}/`], ['og:image', `${siteUrl}/og-image.png`]].map(([property, content]) => ({
          tag: 'meta',
          attrs: { property, content },
          injectTo: 'head',
        }))
      : [],
});

export default defineConfig(({ mode }) => {
  const siteUrl = (loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL ?? '').replace(/\/$/, '');
  return { plugins: [react(), tailwindcss(), socialTags(siteUrl)] };
});
