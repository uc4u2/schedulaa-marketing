import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { STATIC_ROUTES } from '../../src/lib/seo/routeRegistry';

test('new editorial resource is registered and has substantive content', () => {
  assert.ok(STATIC_ROUTES.includes('/resources/automation-checklist'));
  const source = readFileSync('src/app/resources/automation-checklist/page.tsx', 'utf8');
  assert.match(source, /permissions and customer consent/i);
  assert.match(source, /sample data/i);
});

test('marketing and payroll social image paths resolve to files', () => {
  const configs = ['src/legacy-content/marketing/config.js', 'src/legacy-content/payroll/config.js'];
  for (const file of configs) {
    const source = readFileSync(file, 'utf8');
    for (const match of source.matchAll(/\$\{BASE_URL\}(\/images\/[^`]+\.(?:png|jpg|webp))/g)) {
      assert.ok(existsSync(`public${match[1]}`), `${file}: missing ${match[1]}`);
    }
  }
});

test('Client 360 example labels appointment payments rather than universal lifetime value', () => {
  const source = readFileSync('src/components/marketing/Client360Visual.tsx', 'utf8');
  assert.match(source, /APPOINTMENT PAYMENTS/);
  assert.doesNotMatch(source, /lifetime value/i);
});
