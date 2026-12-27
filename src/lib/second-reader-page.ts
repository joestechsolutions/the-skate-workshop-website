// The second reader's page (the app repo's supabase/functions/second-reader and 0147). Somebody outside the team reads the
// reports about a person who runs the app, in that person's place. The mail carries a link with a one-time word behind "#".
//
// This side knows nothing and keeps nothing: the page is the same for everybody, the word never reaches this server, and the
// browser speaks straight to our function. So it is plain HTML of its own, like /recap/stop: not the site's layout, which
// brings the navigation and the analytics. While the function's switch is off, every link answers "does not work".

import { createHash } from 'node:crypto'
import { DEVICE_KEY, SCRIPT } from './second-reader-script'
import { WORDS } from './second-reader-words'

/** The function (project opdylccotyxejwikbqyb). It lets in this site's pages alone. */
export const READER_ENDPOINT = 'https://opdylccotyxejwikbqyb.supabase.co/functions/v1/second-reader'

/** JSON that can stand inside a <script>: no "<" can end it, and no line separator breaks an old engine. */
const inScript = (value: unknown) =>
  JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .split(String.fromCharCode(0x2028)).join('\\u2028')
    .split(String.fromCharCode(0x2029)).join('\\u2029')

export const PAGE_SCRIPT = `${SCRIPT}(${inScript(WORDS)}, ${inScript(READER_ENDPOINT)}, ${inScript(DEVICE_KEY)});`

const STYLE = [
  'html{-webkit-text-size-adjust:100%;text-size-adjust:100%}',
  'body{margin:0;background:#FFFFFF;color:#2C292A;font-family:-apple-system,BlinkMacSystemFont,system-ui,Roboto,sans-serif;font-size:1.0625rem;line-height:1.5;overflow-wrap:break-word;word-wrap:break-word}',
  '.bar{background:#D7232B;color:#FFFFFF;padding:14px 16px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:.875rem}',
  // The room at the sides stays as it is when the text grows, so that long words keep theirs.
  'main{max-width:36em;padding:24px 16px 48px}',
  'h1{font-size:1.5rem;line-height:1.25;margin:0 0 .75rem;outline:none}',
  'h2{font-size:1rem;line-height:1.35;margin:0 0 .25rem}',
  'p{margin:0 0 1rem}',
  'ol,ul{margin:0;padding:0 0 0 1.25em}',
  'li{margin:0 0 .6rem}',
  'a{color:#2C292A}',
  'blockquote{margin:0 0 .75rem;padding:8px 12px;border-left:4px solid #D9D4D5;white-space:pre-wrap}',
  '.part{margin:0 0 1.25rem}',
  '.part p{margin-bottom:.5rem}',
  '.first{border:2px solid #2C292A;border-radius:12px;padding:12px}',
  '.reason{font-weight:700}',
  '.news{font-weight:700;border-left:4px solid #D7232B;padding:8px 12px}',
  '.quiet{color:#5E5859;font-size:.9375rem}',
  '.trouble{margin:.75rem 0 0;font-weight:700}',
  '.act{border-top:1px solid #D9D4D5;padding:1rem 0}',
  '.back{border-top:1px solid #D9D4D5;padding:1rem 0 0}',
  '.rows{list-style:none;padding:0;margin:0 0 1rem}',
  'label{display:block;font-weight:700;margin:0 0 .5rem}',
  'textarea{display:block;width:100%;box-sizing:border-box;font:inherit;padding:.625rem .75rem;border:1px solid #8A8486;border-radius:12px;margin:0 0 .75rem;background:#FFFFFF;color:inherit}',
  // Grows with its words, at any text size: a minimum height, never a fixed one.
  'button{display:block;width:100%;min-height:3rem;padding:.625rem 1rem;margin:0 0 .625rem;border:1px solid #2C292A;border-radius:12px;background:#FFFFFF;color:#2C292A;font:inherit;font-weight:700;text-align:center;cursor:pointer}',
  'button.strong{background:#2C292A;color:#FFFFFF}',
  'button.row{text-align:left;font-weight:400}',
  'button.row span{display:block}',
  'button.row span:first-child{font-weight:700}',
  'button:focus,a:focus,textarea:focus{outline:3px solid #D7232B;outline-offset:2px}',
  // For a screen reader alone: what it says stands on the page as well.
  '#live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}',
].join('\n')

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

const hash = (text: string) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`

/** Nothing may load, run or be reached but this page's own script and style, and our function. */
export const POLICY = [
  "default-src 'none'",
  `script-src ${hash(PAGE_SCRIPT)}`,
  `style-src ${hash(STYLE)}`,
  `connect-src ${READER_ENDPOINT}`,
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ')

// The title names nothing: it is what a history or an open tab shows. No translation by the browser: it would send the words of
// a report to somebody else.
export const PAGE = [
  '<!doctype html><html lang="en" translate="no" class="notranslate"><head><meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1">',
  '<meta name="robots" content="noindex, nofollow, noarchive">',
  '<meta name="referrer" content="no-referrer">',
  '<meta name="google" content="notranslate">',
  '<title>The Skate Workshop</title>',
  `<style>${STYLE}</style></head><body>`,
  '<div class="bar">The Skate Workshop</div>',
  `<main><div id="page"><noscript><p>${escape(WORDS.noScript)}</p></noscript></div><div id="live" role="status" aria-live="polite"></div></main>`,
  `<script>${PAGE_SCRIPT}</script>`,
  '</body></html>',
].join('\n')

export function secondReaderResponse(): Response {
  return new Response(PAGE, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      // Kept by nobody, and changed by nobody on the way (Cloudflare can put scripts into a page).
      'Cache-Control': 'no-store, no-transform',
      'Content-Security-Policy': POLICY,
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Referrer-Policy': 'no-referrer',
      'Cross-Origin-Opener-Policy': 'same-origin',
    },
  })
}
