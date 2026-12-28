import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const GH_BASE = '/trans-asian-chamber/';

function rewriteAssetBase(base: string): Plugin {
  const prefix = base.replace(/\/$/, '');
  return {
    name: 'rewrite-asset-base',
    apply: 'build',
    transform(code, id) {
      if (!/\.(ts|tsx|js|jsx|css)$/.test(id) || id.includes('node_modules')) return null;
      if (!code.includes('/assets/')) return null;
      return code
        .replaceAll('"/assets/', `"${prefix}/assets/`)
        .replaceAll("'/assets/", `'${prefix}/assets/`)
        .replaceAll('`/assets/', `\`${prefix}/assets/`)
        .replaceAll('url(/assets/', `url(${prefix}/assets/`);
    },
    transformIndexHtml(html) {
      return html.replaceAll('"/assets/', `"${prefix}/assets/`);
    },
  };
}

export default defineConfig({
  base: GH_BASE,
  plugins: [react(), tailwindcss(), rewriteAssetBase(GH_BASE)],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
