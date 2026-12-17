import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/SpeakMind/' : '/',
  plugins:
    mode === 'desktop'
      ? []
      : [
          VitePWA({
            registerType: 'prompt',
            injectRegister: 'script-defer',
            manifest: {
              lang: 'zh-CN',
              name: '言知 · SpeakMind',
              short_name: '言知',
              start_url: './',
              scope: './',
              display: 'standalone',
              background_color: '#ffffff',
              theme_color: '#08765f',
              icons: [192, 512].map((n) => ({
                src: `icons/icon-${n}.png`,
                sizes: `${n}x${n}`,
                type: 'image/png',
              })),
            },
            workbox: {
              globPatterns: ['**/*.{js,css,html,png,svg,webp,woff2}'],
              navigateFallback: 'index.html',
            },
          }),
        ],
  test: { environment: 'node' },
}));
