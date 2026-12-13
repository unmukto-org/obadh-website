export const playgroundRoute = '/playground/';

export function checkPlaygroundRedirect(html, fail) {
  const destination = 'https://obadh.im/';
  const refresh = html.match(/<meta http-equiv="refresh" content="0;url=([^"]+)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (refresh !== destination) fail(playgroundRoute, 'redirect destination is missing or incorrect');
  if (canonical !== destination) fail(playgroundRoute, 'redirect canonical is missing or incorrect');
  if (!html.includes('<meta name="robots" content="noindex"')) {
    fail(playgroundRoute, 'redirect is missing noindex');
  }
  if (!html.includes(`<a href="${destination}"`)) {
    fail(playgroundRoute, 'redirect is missing its fallback link');
  }
}
