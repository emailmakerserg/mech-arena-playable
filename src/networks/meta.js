// Meta (Facebook, Instagram, Audience Network): store redirect via FbPlayableAd.onCTAClick(),
// with the store URL supplied by the platform itself.
export function createNetwork() {
  return {
    name: 'meta',
    ready: () => Promise.resolve(),
    onVisibility: (fn) => document.addEventListener('visibilitychange', () => fn(!document.hidden)),
    openStore: () => window.FbPlayableAd?.onCTAClick(),
    gameEnd: () => {},
  };
}
