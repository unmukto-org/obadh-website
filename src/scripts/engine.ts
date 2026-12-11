/**
 * Loads the real Obadh engine, compiled to WebAssembly, in the visitor's browser.
 *
 * It is the published `obadh-engine` npm package, the same one any website
 * installs, started with no model files: the typing rules alone, which is what
 * the writing guide documents. Nothing is downloaded but the wasm, from this
 * origin, and nothing is sent anywhere.
 *
 * About 810 KB of wasm (274 KB with Brotli), so it is fetched only once and
 * only when a box on the page wants it.
 */
import wasmUrl from 'obadh-engine/obadh.wasm?url';

type Engine = { transliterate(input: string): string };

let pending: Promise<Engine> | null = null;

/** Resolves once, then hands the same instance to every caller. */
export function loadEngine(): Promise<Engine> {
  if (pending) return pending;

  pending = (async () => {
    const { start } = await import('obadh-engine');
    // `models: false` is the preview alone: no lexicon, no obadh-lm, no
    // request to another host. Without models there is nothing slow to keep
    // off the main thread, and nothing to learn, so no worker and no store.
    return start({ models: false, worker: false, personal: null, wasmUrl });
  })();

  return pending;
}

/** Warms the fetch without blocking anything, for when a demo is below the fold. */
export function prefetchEngine(): void {
  if (pending) return;
  const start = () => void loadEngine().catch(() => undefined);
  if ('requestIdleCallback' in window) {
    (window as Window & { requestIdleCallback: (cb: () => void, o?: object) => number })
      .requestIdleCallback(start, { timeout: 3000 });
  } else {
    setTimeout(start, 1200);
  }
}
