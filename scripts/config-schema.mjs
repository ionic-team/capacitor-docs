// @ts-check
import fs from 'fs';
import fetch from 'node-fetch';

/**
 * Keeps the "## Schema" section of the Capacitor config reference in sync with
 * the `CapacitorConfig` interface of the CLI (cli/src/declarations.ts).
 *
 * The published npm package only ships a reformatted `dist/declarations.d.ts`
 * (no `src/`, 4-space indent, no blank lines between members), so instead the
 * npm dist-tag is resolved to the commit it was published from (`gitHead`), and
 * the source file is read from GitHub at that commit.
 *
 * To document another version, add an entry below.
 */

// @ts-ignore
const ROOT = new URL('../', import.meta.url);

const NPM_PACKAGE = '@capacitor/cli';
const GITHUB_REPO = 'ionic-team/capacitor';
const SOURCE_PATH = 'cli/src/declarations.ts';

/**
 * @typedef {Object} ConfigDoc
 * @property {string} file Markdown file to update, relative to the repo root
 * @property {string} tag npm dist-tag of `@capacitor/cli` the docs describe
 */
/** @type {ConfigDoc[]} */
const configDocs = [
  { file: 'docs/main/reference/config.md', tag: 'latest' },
  { file: 'versioned_docs/version-v8/main/reference/config.md', tag: 'latest-8' },
  { file: 'versioned_docs/version-v7/main/reference/config.md', tag: 'latest-7' },
];

/**
 * @param {string} url
 * @returns {Promise<Response>}
 */
async function fetchOk(url) {
  const rsp = await fetch(url);
  if (!rsp.ok) {
    throw new Error(`${rsp.status} ${rsp.statusText} fetching ${url}`);
  }
  // @ts-ignore node-fetch's Response is compatible
  return rsp;
}

/**
 * @param {string} tag
 * @returns {Promise<{ version: string; ref: string }>}
 */
async function resolveTag(tag) {
  const rsp = await fetchOk(`https://registry.npmjs.org/${NPM_PACKAGE.replace('/', '%2f')}/${tag}`);
  const manifest = /** @type {any} */ (await rsp.json());
  if (!manifest.version) {
    throw new Error(`npm tag "${tag}" of ${NPM_PACKAGE} did not resolve to a version`);
  }
  // `gitHead` is the exact commit that was published. Release tags are the bare
  // version number, so use that if an old manifest has no `gitHead`.
  return { version: manifest.version, ref: manifest.gitHead ?? manifest.version };
}

/**
 * @param {string} ref
 * @returns {Promise<string>}
 */
async function getSchema(ref) {
  const rsp = await fetchOk(`https://raw.githubusercontent.com/${GITHUB_REPO}/${ref}/${SOURCE_PATH}`);
  const source = (await rsp.text()).replace(/\s+$/, '');
  if (!source.includes('export interface CapacitorConfig')) {
    throw new Error(`${SOURCE_PATH}@${ref} does not look like the Capacitor config declarations`);
  }
  return source;
}

/**
 * Replaces the TypeScript code block under the "## Schema" heading.
 *
 * @param {string} markdown
 * @param {string} schema
 * @returns {string}
 */
function replaceSchema(markdown, schema) {
  const lines = markdown.split('\n');
  const heading = lines.findIndex((line) => line.trim() === '## Schema');
  if (heading === -1) {
    throw new Error('could not find the "## Schema" heading');
  }
  const nextHeading = lines.findIndex((line, i) => i > heading && line.startsWith('## '));
  const open = lines.findIndex((line, i) => i > heading && line.startsWith('```typescript'));
  if (open === -1 || (nextHeading !== -1 && open > nextHeading)) {
    throw new Error('could not find the typescript code block in the "## Schema" section');
  }
  // The schema's own doc comments contain indented fences (` * ```shell`), so only
  // a fence at the very start of a line closes the block.
  const close = lines.findIndex((line, i) => i > open && line === '```');
  if (close === -1) {
    throw new Error('could not find the end of the typescript code block in the "## Schema" section');
  }
  return [...lines.slice(0, open + 1), ...schema.split('\n'), ...lines.slice(close)].join('\n');
}

/**
 * @param {ConfigDoc} doc
 */
async function updateConfigDoc(doc) {
  const { version, ref } = await resolveTag(doc.tag);
  const schema = await getSchema(ref);

  const fileUrl = new URL(doc.file, ROOT);
  const current = fs.readFileSync(fileUrl, 'utf8');
  const updated = replaceSchema(current, schema);

  if (updated === current) {
    console.log(`${doc.file}: up to date (${NPM_PACKAGE}@${doc.tag} = ${version})`);
    return;
  }
  fs.writeFileSync(fileUrl, updated);
  console.log(`${doc.file}: updated from ${NPM_PACKAGE}@${doc.tag} = ${version} (${ref.slice(0, 7)})`);
}

// Fail the run (and so the workflow) if any file can't be updated, rather than
// silently leaving stale docs. The other files are still attempted first.
const results = await Promise.allSettled(configDocs.map(updateConfigDoc));
results.forEach((result, i) => {
  if (result.status === 'rejected') {
    console.error(`${configDocs[i].file}: ${result.reason?.message ?? result.reason}`);
    process.exitCode = 1;
  }
});
