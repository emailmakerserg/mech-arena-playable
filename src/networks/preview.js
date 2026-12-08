// Build for browser and showcase preview. Inside the showcase, "store" posts a message to the parent page;
// when opened standalone, it opens the store URL in a new tab.
// Adapter contract (shared across all networks):
//   ready() → Promise — the environment is ready to display the ad
//   onVisibility(fn(visible)) — the ad was hidden or became visible again
//   openStore() — install CTA triggered
//   gameEnd() — gameplay has finished
export function createNetwork({ storeUrl }) {
  const embedded = window.parent !== window;
  const tell = (type) => window.parent.postMessage({ source: 'mech-arena', type }, '*');
  return {
    name: 'preview',
    ready: () => Promise.resolve(),
    onVisibility: (fn) => document.addEventListener('visibilitychange', () => fn(!document.hidden)),
    openStore: () => (embedded ? tell('cta') : window.open(storeUrl, '_blank')),
    gameEnd: () => embedded && tell('end'),
  };
}
