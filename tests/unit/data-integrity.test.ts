import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { projects, getProjectBySlug, getRelatedProjects } from '../../src/data/projects';
import { navigation } from '../../src/data/navigation';
import { socials } from '../../src/data/socials';
import { skills, skillCategories } from '../../src/data/skills';
import { experience } from '../../src/data/experience';
import { education } from '../../src/data/education';
import { profile } from '../../src/data/profile';

const root = join(__dirname, '..', '..');
const walk = (dir: string): string[] => readdirSync(dir).flatMap((e) => { const f = join(dir, e); return statSync(f).isDirectory() ? walk(f) : [f]; });

test('project slugs are unique, URL-safe and resolvable', () => {
  const slugs = projects.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const p of projects) { assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/); assert.equal(getProjectBySlug(p.slug)?.title, p.title); }
  assert.equal(getProjectBySlug('nope'), undefined);
});

test('the four verified projects are present with real GitHub links and no fake live links', () => {
  assert.deepEqual(projects.map((p) => p.slug).sort(), ['abie-garage', 'exam-system', 'resto-delight', 'transport-management']);
  for (const p of projects) {
    assert.match(p.githubUrl, /^https:\/\/github\.com\/temesgen5586-git\/[\w.-]+$/);
    assert.ok(p.liveUrl === null || /^https:\/\//.test(p.liveUrl));
    assert.ok(p.features.length > 0 && p.tech.length > 0 && p.imageAlt.length > 5);
  }
});

test('related projects never include the current one', () => {
  for (const p of projects) assert.equal(getRelatedProjects(p.slug).some((r) => r.slug === p.slug), false);
});

test('every navigation link points at a real route and is unique', () => {
  for (const item of navigation) assert.ok(existsSync(join(root, 'src/app', item.href === '/' ? '' : item.href.slice(1), 'page.tsx')), item.href);
  assert.equal(new Set(navigation.map((i) => i.href)).size, navigation.length);
  assert.ok(existsSync(join(root, 'src/app/projects/[slug]/page.tsx')));
});

test('socials are well-formed, unique, and exclude X/YouTube', () => {
  for (const s of socials) { if (s.platform === 'email') assert.equal(s.href, `mailto:${profile.email}`); else assert.match(s.href, /^https:\/\//); }
  assert.equal(new Set(socials.map((s) => s.platform)).size, socials.length);
  assert.equal(socials.some((s) => /twitter|x\.com|youtube/i.test(s.href)), false);
});

test('skills: unique, known categories, logo file exists, includes requested stack, no invented levels', () => {
  const names = skills.map((s) => s.name);
  assert.equal(new Set(names).size, names.length);
  for (const s of skills) { assert.ok(skillCategories.includes(s.category)); assert.ok(existsSync(join(root, 'public/icons', `${s.icon}.svg`)), `${s.icon}.svg`); assert.equal('level' in s, false); }
  for (const n of ['NestJS', 'React Native', 'Next.js', 'PostgreSQL', 'Tailwind CSS']) assert.ok(names.includes(n), n);
});

test('experience is categorised; personal projects are not labelled employment', () => {
  assert.equal(experience.some((e) => e.kind === 'Professional employment'), false);
  assert.ok(experience.length > 0 && education.courses.length > 0);
});

test('resume and profile image exist', () => {
  assert.ok(existsSync(join(root, 'public', profile.resumeUrl)));
  assert.ok(existsSync(join(root, 'src/assets/images/profile.jpg')));
});

test('screenshot statistics were not copied into the site', () => {
  const text = walk(join(root, 'src')).filter((f) => /\.(ts|tsx)$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('\n');
  assert.equal(/Happy Clients|2\+ Years|20\+ Technologies|10\+ Projects/i.test(text), false);
});

test('no secrets hard-coded; server env never read in client code', () => {
  for (const f of walk(join(root, 'src')).filter((x) => /\.(ts|tsx)$/.test(x))) {
    const c = readFileSync(f, 'utf8');
    assert.equal(/re_[A-Za-z0-9]{20,}/.test(c), false, f);
    assert.equal(/NEXT_PUBLIC_[A-Z_]*(KEY|SECRET|TOKEN|PASSWORD)/.test(c), false, f);
    if (f.includes('/components/')) assert.equal(/process\.env\.(RESEND|CONTACT)_/.test(c), false, f);
  }
});
