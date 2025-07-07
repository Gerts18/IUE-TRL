import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mkcert from 'vite-plugin-mkcert';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    mkcert(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: "IUETRL Desktop",
        short_name: "IUETRL",
        start_url: "/organizaciones",
        description: "Software de gestion y trazabilidad de proyectos usando TRL",
        theme_color: "#ffffff",
        display: "standalone",
        icons: [
          {
            src: "web-app-manifest-192x192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "web-app-manifest-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "web-app-manifest-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ],
        screenshots: [
          {
            src: "desktop1.png",
            sizes: "1893x867",
            type: "image/png",
            form_factor: "wide"
          },
          {
            src: "mobile1.png",
            sizes: "1290x2796",
            type: "image/png"
          }
        ]
      }
    })
  ],
  server: {
    https: true,
    port: 5173
  }
});
