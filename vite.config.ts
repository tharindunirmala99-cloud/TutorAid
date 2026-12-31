import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

// On TEST and STAGE: hide the site from search engines and leave out Google Tag Manager,
// so test visits don't reach the live analytics.
const testEnvironmentHtml = (appEnv: string): Plugin => ({
  name: 'test-environment-html',
  transformIndexHtml(html) {
    const replaceOrFail = (source: string, pattern: RegExp, replacement: string) => {
      if (!pattern.test(source)) {
        throw new Error(`index.html no longer matches ${pattern}; update testEnvironmentHtml in vite.config.ts`);
      }
      return source.replace(pattern, replacement);
    };

    let result = replaceOrFail(html, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow">');
    result = replaceOrFail(result, /<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->/, '');
    result = replaceOrFail(result, /<!-- Google Tag Manager \(noscript\) -->[\s\S]*?<!-- End Google Tag Manager \(noscript\) -->/, '');
    return replaceOrFail(result, /<title>/, `<title>[${appEnv.toUpperCase()}] `);
  },
});

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    const isTestEnvironment = ['test', 'stage'].includes(env.VITE_APP_ENV);
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react(), svgr(), isTestEnvironment && testEnvironmentHtml(env.VITE_APP_ENV)],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
