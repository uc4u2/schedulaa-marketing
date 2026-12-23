import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NextRequest } from 'next/server';
import { proxy } from '../../src/proxy';
import { middleware } from '../../middleware';

test('production never exposes internal previews even if the preview flag is enabled', () => {
  const previous = process.env.MARKETING_INTERNAL_PREVIEW;
  process.env.MARKETING_INTERNAL_PREVIEW = '1';
  try {
    const response = proxy(new NextRequest('https://www.schedulaa.com/en/internal-preview/homepage-b2'));
    assert.equal(response.status, 404);
    assert.match(response.headers.get('x-robots-tag') || '', /noindex/);
  } finally {
    if (previous === undefined) { delete process.env.MARKETING_INTERNAL_PREVIEW; }
    else { process.env.MARKETING_INTERNAL_PREVIEW = previous; }
  }
});

test('staging application pages carry noindex without changing production headers', () => {
  const staging = proxy(new NextRequest('https://schedulaa-marketing-staging.onrender.com/en'));
  const production = proxy(new NextRequest('https://www.schedulaa.com/en'));
  assert.match(staging.headers.get('x-robots-tag') || '', /noindex/);
  assert.equal(production.headers.get('x-robots-tag'), null);
});

test('a production build fails closed when the external host is unavailable', () => {
  const env = process.env as Record<string, string | undefined>;
  const previous = { node: env.NODE_ENV, preview: env.MARKETING_INTERNAL_PREVIEW, allowed: env.NEXT_PUBLIC_MARKETING_PREVIEW_BUILD_ALLOWED };
  env.NODE_ENV = 'production';
  env.MARKETING_INTERNAL_PREVIEW = '1';
  env.NEXT_PUBLIC_MARKETING_PREVIEW_BUILD_ALLOWED = '0';
  try {
    const request = new NextRequest('http://localhost/en/internal-preview/homepage-b2');
    assert.equal(proxy(request).status, 404);
    assert.equal(middleware(request).status, 404);
  } finally {
    for (const [key, value] of Object.entries({ NODE_ENV: previous.node, MARKETING_INTERNAL_PREVIEW: previous.preview, NEXT_PUBLIC_MARKETING_PREVIEW_BUILD_ALLOWED: previous.allowed })) {
      if (value === undefined) { delete env[key]; } else { env[key] = value; }
    }
  }
});
