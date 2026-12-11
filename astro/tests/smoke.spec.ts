import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const U = process.env.BLOG_URL ?? 'http://localhost:4324/read/blog/tech/';
for (const [w, h] of [[390, 844], [1280, 800]]) {
  test(`home ${w}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    const r = await page.goto(U); expect(r?.status()).toBe(200);
    await expect(page.locator('h1')).toContainText('Tech guides for India');
    await page.screenshot({ path: `C:/ws/.playwright-cli/preview-blog-${w}.png`, fullPage: false });
    const a = await new AxeBuilder({ page }).analyze();
    console.log(`axe ${w}: ${a.violations.map((v) => v.id + ':' + v.nodes.length).join(',') || 'none'}`);
    expect(a.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious')).toEqual([]);
  });
}
test('post page', async ({ page }) => {
  const r = await page.goto(U + 'developer-and-web/http-status-codes/'); expect(r?.status()).toBe(200);
  await expect(page.locator('article h1')).toContainText('HTTP Status Codes');
});
