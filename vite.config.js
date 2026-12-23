// Everything goes into one HTML file, so the game opens with a double click, without a server.
export default {
  base: './',
  build: { target: 'es2022', assetsInlineLimit: 1e8, cssCodeSplit: false, modulePreload: false, chunkSizeWarningLimit: 3000,
    rollupOptions: { output: { inlineDynamicImports: true } } },
};
