import { defineConfig } from 'vite';
// The repository root also works on branch-based Pages. Vite replaces only
// the runtime entry so development/production builds still use Three.js.
export default defineConfig({
  base:'./',
  plugins:[{name:'nameless-three-entry',transformIndexHtml:{order:'pre',handler(html){
    return html.replace('<script defer src="./docs/bundle.js"></script>',
      '<script type="module" src="/src/main-three.ts"></script>');
  }}}],
  build:{outDir:'dist-vite',target:'es2022'}
});
