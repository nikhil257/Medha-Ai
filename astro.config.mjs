// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

const local = (name, cssVariable, file, weights, fallbacks) => ({
  provider: fontProviders.local(),
  name,
  cssVariable,
  fallbacks,
  options: {
    variants: Object.entries(weights).map(([style, weight]) => ({
      weight,
      style: 'normal',
      src: [`./src/assets/fonts/${file}-${style}.woff2`],
    })),
  },
});

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // Astro 7 defaults to JSX-style stripping, which drops spaces between inline elements.
  compressHTML: true,
  fonts: [
    local('Geist', '--font-geist', 'Geist', { Light: 300, Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 }, ['sans-serif']),
    local('Roboto Serif', '--font-roboto-serif', 'RobotoSerif28pt', { Light: 300, Regular: 400, Medium: 500, SemiBold: 600 }, ['serif']),
    // Logo wordmark only; downloaded at build time.
    { provider: fontProviders.google(), name: 'El Messiri', cssVariable: '--font-el-messiri', weights: [400], styles: ['normal'], subsets: ['latin'] },
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
