// @ts-check
import fetch from 'node-fetch';

/**
 * Retrying is opt-in: pass `--retry` to a script (e.g. `npm run generate-plugin-docs -- --retry`).
 * The GitHub workflow does, since a scheduled run can't be re-run by hand when a CDN has a
 * transient error. Without it, scripts fail fast, which is what you want when running locally.
 */
const RETRY_ENABLED = process.argv.includes('--retry');

const MAX_ATTEMPTS = RETRY_ENABLED ? 6 : 1;
const BASE_DELAY_MS = 2000;

/**
 * @param {number} ms
 */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetches `url` and passes the response to `read`.
 *
 * A non-2xx response (e.g. a CDN error page) or an unreadable body is always an error, so an
 * error page is never returned as content. With `--retry`, failures (including network errors)
 * are retried up to `MAX_ATTEMPTS` times with exponential backoff (2s, 4s, 8s, 16s, 32s) and
 * jitter, so parallel requests don't all retry at the same moment.
 *
 * @template T
 * @param {string} url
 * @param {(rsp: import('node-fetch').Response) => Promise<T>} read
 * @returns {Promise<T>}
 */
export async function fetchWithRetry(url, read) {
  let lastError = null;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const rsp = await fetch(url);
      if (!rsp.ok) {
        throw new Error(`${rsp.status} ${rsp.statusText} (${rsp.headers.get('content-type')})`);
      }
      return await read(rsp);
    } catch (e) {
      lastError = e;
      if (attempt < MAX_ATTEMPTS) {
        const ceiling = BASE_DELAY_MS * 2 ** (attempt - 1);
        const delay = ceiling / 2 + Math.random() * (ceiling / 2);
        console.warn(
          `Attempt ${attempt}/${MAX_ATTEMPTS} failed for ${url}: ${e.message}. Retrying in ${(delay / 1000).toFixed(1)}s...`,
        );
        await sleep(delay);
      }
    }
  }
  const attempts = MAX_ATTEMPTS > 1 ? ` after ${MAX_ATTEMPTS} attempts` : '';
  throw new Error(`Failed to fetch ${url}${attempts}: ${lastError?.message}`);
}
