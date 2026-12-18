import { expect, test, type Page } from '@playwright/test';

const routes = ['/', '/about', '/skills', '/projects', '/projects/exam-system', '/projects/abie-garage', '/projects/resto-delight', '/projects/transport-management', '/experience', '/education', '/contact'];

function trackConsole(page: Page) {
  const problems: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('pageerror', (e) => problems.push(String(e)));
  return problems;
}

test.describe('routes', () => {
  for (const route of routes) {
    test(`renders ${route} with header, footer, one h1 and no console errors`, async ({ page }) => {
      const problems = trackConsole(page);
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.getByRole('banner').first()).toBeVisible();
      await expect(page.locator('footer')).toBeVisible();
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/Temesgen Worku/);
      await page.waitForLoadState('networkidle');
      const broken = await page.$$eval('img', (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
      expect(broken).toEqual([]);
      expect(problems).toEqual([]);
    });
  }
  test('unknown route shows the 404 page', async ({ page }) => {
    const res = await page.goto('/nope');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
    const bad = await page.goto('/projects/not-a-project');
    expect(bad?.status()).toBe(404);
  });
});

test.describe('desktop navigation', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('top navigation links navigate, mark the active page, and back/forward work', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    for (const [label, url] of [['About', '/about'], ['Contact', '/contact'], ['Experience', '/experience'], ['Projects', '/projects'], ['Skills', '/skills'], ['Education', '/education'], ['Home', '/']] as const) {
      await nav.getByRole('link', { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`${url === '/' ? '/$' : url + '$'}`));
      await expect(nav.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page');
    }
    await page.goBack();
    await expect(page).toHaveURL(/\/education$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/$/);
  });

  test('header stays pinned while the page scrolls; back-to-top works', async ({ page }) => {
    await page.goto('/about');
    await page.evaluate(() => window.scrollTo(0, 800));
    await page.waitForTimeout(300);
    expect((await page.locator('header').boundingBox())?.y).toBeLessThanOrEqual(1);
    await page.getByRole('button', { name: 'Back to top' }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
  });

  test('homepage shows every section in order, no stats strip, no X/YouTube, real profile image', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Temesgen');
    for (const t of ['Software engineer, builder, lifelong learner.', 'Technologies I work with', 'Featured Projects', 'Experience & Education', "Let's work together"]) await expect(page.getByRole('heading', { name: t })).toBeVisible();
    for (const t of ['ExamSystem', 'Abie Garage', 'RestoDelight', 'Transport Management']) await expect(page.getByRole('heading', { name: t })).toBeVisible();
    await expect(page.getByRole('form', { name: 'Contact form' })).toBeVisible();
    await expect(page.getByText('Happy Clients')).toHaveCount(0);
    await expect(page.locator('a[href*="youtube"], a[href*="twitter.com"], a[href*="x.com"]')).toHaveCount(0);
    await expect(page.getByRole('img', { name: /Portrait of Temesgen Worku/ }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Download CV' }).first()).toHaveAttribute('href', '/resume/Temesgen-Worku-Resume.pdf');
  });

  test('theme toggle switches and persists across reload', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe('rgb(244, 247, 255)');
  });

  test('site search finds skills and links to the matching page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Search the portfolio' }).click();
    const search = page.getByRole('textbox', { name: 'Search pages, projects, and skills' });
    await search.fill('PostgreSQL');
    await page.getByRole('dialog').getByRole('link', { name: /PostgreSQL.*Database/i }).click();
    await expect(page).toHaveURL(/\/education$/);
  });

  test('custom T cursor activates on desktop and follows the mouse without blocking clicks', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/has-t-cursor/);
    await page.mouse.move(300, 300);
    await page.mouse.move(500, 400);
    const cursor = page.getByTestId('t-cursor');
    await expect(cursor).toHaveCSS('opacity', '1');
    const skillsLink = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Skills' });
    await skillsLink.hover();
    await expect(cursor.locator('.t-cursor-body')).toHaveAttribute('data-state', 'link');
    await expect(cursor).toHaveCSS('pointer-events', 'none');
    await skillsLink.click();
    await expect(page).toHaveURL(/\/skills$/);
  });

  test('custom cursor is disabled with reduced motion', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/');
    await page.mouse.move(400, 400);
    await expect(page.locator('html')).not.toHaveClass(/has-t-cursor/);
    await ctx.close();
  });
});

test.describe('skills page', () => {
  test('category tabs and layouts change content without reload', async ({ page }) => {
    await page.goto('/skills');
    const group = page.getByRole('group', { name: 'Skill category' });
    await expect(page.getByRole('heading', { name: 'NestJS' })).toBeVisible();
    await group.getByRole('button', { name: /^Database/ }).click();
    await expect(page.getByRole('heading', { name: 'PostgreSQL' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'React Native' })).toHaveCount(0);
    expect(page.url()).toMatch(/\/skills$/);
    await page.getByRole('group', { name: 'Layout' }).getByRole('button', { name: 'Stack overview' }).click();
    await expect(page.getByRole('region', { name: 'Database' })).toBeVisible();
    await page.getByRole('group', { name: 'Layout' }).getByRole('button', { name: 'Compact icons' }).click();
    await expect(page.getByRole('img', { name: 'MySQL logo' })).toBeVisible();
  });
  test('shows no invented percentages or proficiency levels', async ({ page }) => {
    await page.goto('/skills');
    await expect(page.locator('main')).not.toContainText(/\d+\s?%|Beginner|Intermediate|Advanced/);
  });
});

test.describe('projects', () => {
  test('image preview shows project details and opens the next project in the dialog', async ({ page }) => {
    await page.goto('/projects');
    await page.getByRole('button', { name: 'Preview ExamSystem' }).click();
    let dialog = page.getByRole('dialog', { name: 'ExamSystem' });
    for (const heading of ['Problem', 'How it was built', 'Frameworks, languages & tools', 'Result']) {
      await expect(dialog.getByRole('heading', { name: heading })).toBeVisible();
    }
    await dialog.getByRole('button', { name: /Next project Abie Garage/ }).click();
    dialog = page.getByRole('dialog', { name: 'Abie Garage' });
    await expect(dialog.getByRole('heading', { name: 'Abie Garage' })).toBeVisible();
    await dialog.getByRole('button', { name: 'Close project preview' }).click();
    await expect(dialog).toHaveCount(0);
  });

  test('filter by category and open a detail page with all sections', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.locator('main article')).toHaveCount(4);
    await page.getByRole('group', { name: 'Project category' }).getByRole('button', { name: /^Management System/ }).click();
    await expect(page.locator('main article')).toHaveCount(2);
    await page.getByRole('button', { name: 'Preview Abie Garage' }).click();
    await page.getByRole('link', { name: 'Project URL' }).click();
    await expect(page).toHaveURL(/\/projects\/abie-garage$/);
    for (const h of ['About this project', 'Problem statement', 'How it was built', 'Frameworks, languages and tools', 'Result', 'Objectives', 'Main features', 'Technologies', 'Architecture overview', 'Screenshot', 'Planned improvements', 'Related projects']) await expect(page.getByRole('heading', { name: h, exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'View on GitHub' })).toHaveAttribute('href', 'https://github.com/temesgen5586-git/abiegarage');
    await expect(page.getByRole('link', { name: /live demo/i })).toHaveCount(0);
  });
});

test.describe('contact form', () => {
  test('shows validation errors for empty and invalid input', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByRole('alert').filter({ hasText: /name/i }).first()).toBeVisible();
    await page.getByRole('textbox', { name: 'Email' }).fill('not-an-email');
    await page.getByRole('textbox', { name: 'Email' }).blur();
    await expect(page.getByText('Enter a valid email address')).toBeVisible();
  });
  test('server-side validation rejects bad payloads and never fakes success', async ({ request }) => {
    const bad = await request.post('/api/contact', { data: { name: 'A', email: 'x', subject: '', message: '', startedAt: 1 } });
    expect([400, 422]).toContain(bad.status());
    const ok = await request.post('/api/contact', { data: { name: 'Test User', email: 'test@example.com', subject: 'Hello there', message: 'This is a valid message body.', startedAt: Date.now() - 10_000 } });
    expect(ok.status()).toBe(503); // no RESEND_API_KEY in this environment: must be an error, not a fake success
    expect((await ok.json()).ok).toBe(false);
    expect((await request.get('/api/contact')).status()).toBe(405);
  });
  test('UI shows the error state (not success) when the email service is not configured', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('textbox', { name: 'Name' }).fill('Test User');
    await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
    await page.getByRole('textbox', { name: 'Subject' }).fill('Hello there');
    await page.getByRole('textbox', { name: 'Message' }).fill('This is a valid message body.');
    await page.waitForTimeout(2200);
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByText(/not available right now/i)).toBeVisible();
    await expect(page.getByText(/Message sent/)).toHaveCount(0);
  });
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 800 }, hasTouch: true, isMobile: true });
  test('primary navigation remains visible without a drawer on mobile', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(nav).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open navigation menu' })).toHaveCount(0);
    await nav.getByRole('link', { name: 'Skills' }).click();
    await expect(page).toHaveURL(/\/skills$/);
    await expect(nav.getByRole('link', { name: 'Skills' })).toHaveAttribute('aria-current', 'page');
  });
  test('header logo and footer logo are painted on mobile (unique gradient ids)', async ({ page }) => {
    await page.goto('/');
    const header = page.getByRole('banner').first().getByRole('img', { name: 'TW logo' });
    await expect(header).toBeVisible();
    const box = await header.boundingBox();
    expect(box?.width ?? 0).toBeGreaterThan(20);
    const ids = await page.$$eval('linearGradient[id^="tw-g-"]', (n) => n.map((e) => e.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
  test('custom cursor is not rendered visibly on touch', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveClass(/has-t-cursor/);
    await expect(page.getByTestId('t-cursor')).toBeHidden();
  });
});

test.describe('no horizontal overflow at required widths', () => {
  const widths = [320, 375, 390, 430, 640, 768, 1024, 1280, 1440, 1920, 2560];
  for (const width of widths) {
    test(`${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const route of ['/', '/about', '/skills', '/projects', '/projects/resto-delight', '/experience', '/education', '/contact']) {
        await page.goto(route);
        await page.waitForLoadState('networkidle');
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${route} at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }
});
