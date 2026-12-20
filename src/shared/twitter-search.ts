import { env } from '../config/env.js';

export function twitterSearchConfig(shadowFeed = false) {
  // A dedicated ShadowFeed account takes precedence over shared credentials.
  const dedicated = shadowFeed && env.TWITTER_IO_API_KEY.trim();
  if (!dedicated && env.BLIPBIRD_API_KEY) {
    return { origin: 'https://api.blipbird.com', key: env.BLIPBIRD_API_KEY };
  }
  return { origin: 'https://api.twitterapi.io', key: dedicated || env.TWITTERAPI_IO_KEY };
}

export function searchTwitter(params: URLSearchParams, shadowFeed = false): Promise<Response> {
  const { origin, key } = twitterSearchConfig(shadowFeed);
  if (!key) throw new Error('Missing X search credentials');
  return fetch(`${origin}/twitter/tweet/advanced_search?${params}`, {
    headers: { 'X-API-Key': key, 'Content-Type': 'application/json' },
    redirect: 'error',
    signal: AbortSignal.timeout(15000),
  });
}
