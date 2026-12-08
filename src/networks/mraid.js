// MRAID networks (Unity Ads, AppLovin, etc.): wait for ready and viewability; store redirect via mraid.open(url).
// Without window.mraid (e.g. opened directly in a browser), behaves like a normal page.
export function createNetwork({ storeUrl }) {
  const mraid = () => window.mraid;
  return {
    name: 'mraid',
    ready: () => new Promise((resolve) => {
      const m = mraid();
      if (!m) return resolve();
      const whenViewable = () => {
        if (m.isViewable()) return resolve();
        const onChange = (viewable) => {
          if (!viewable) return;
          m.removeEventListener('viewableChange', onChange);
          resolve();
        };
        m.addEventListener('viewableChange', onChange);
      };
      if (m.getState() === 'loading') m.addEventListener('ready', whenViewable);
      else whenViewable();
    }),
    onVisibility: (fn) => {
      mraid()?.addEventListener('viewableChange', (viewable) => fn(Boolean(viewable)));
      document.addEventListener('visibilitychange', () => fn(!document.hidden));
    },
    openStore: () => (mraid() ? mraid().open(storeUrl) : window.open(storeUrl, '_blank')),
    gameEnd: () => {},
  };
}
