/**
 * Standalone Cloudflare Worker for Blue Sky Stones:
 * Handles POST /api/send-email to deliver quote requests to info@blueskystones.com,
 * and serves the static website assets from ./dist when deployed via Cloudflare Workers.
 */

import { onRequestPost, onRequestOptions } from '../functions/api/send-email.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/send-email') {
      if (request.method === 'OPTIONS') {
        return onRequestOptions();
      }
      if (request.method === 'POST') {
        return onRequestPost({ request, env, ctx });
      }
      return new Response('Method Not Allowed', { status: 405 });
    }

    // Serve static assets when deployed with Cloudflare Workers Static Assets
    if (env.ASSETS) {
      const res = await env.ASSETS.fetch(request);
      if (res.status === 404 && !url.pathname.includes('.')) {
        return env.ASSETS.fetch(new Request(new URL('/index.html', request.url), request));
      }
      return res;
    }

    return new Response('Blue Sky Stones Email Worker Active', { status: 200 });
  }
};

