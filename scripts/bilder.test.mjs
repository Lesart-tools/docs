import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { namesOf, shows, spotsOf, spotsOnPages, unlisted } from './bilder.mjs';

const ROOT = join(import.meta.dirname, '..');

test('spots.json is read by id, a spot the walks could not take with its reason', () => {
	const spots = spotsOf({
		'fenster-band': { kind: 'Bild', page: 'fenster', walk: 'fenster', file: 'fenster-band.png' },
		'deuten-abschnitt': { kind: 'Clip', page: 'deuten', file: 'deuten-abschnitt.mp4', seconds: 6.7 },
		'sitzung-x': { kind: 'Bild', page: 'sitzung', reason: 'nicht im Beispielprojekt' },
	});
	assert.deepEqual(spots, [
		{ id: 'deuten-abschnitt', page: 'deuten', kind: 'Clip', file: 'deuten-abschnitt.mp4', reason: null },
		{ id: 'fenster-band', page: 'fenster', kind: 'Bild', file: 'fenster-band.png', reason: null },
		{ id: 'sitzung-x', page: 'sitzung', kind: 'Bild', file: null, reason: 'nicht im Beispielprojekt' },
	]);
});

test('a spot of an unknown kind, a path, or a file of the other kind is refused', () => {
	assert.throws(() => spotsOf({ a: { kind: 'Ton', file: 'a.png' } }), /unbekannte Art/);
	assert.throws(() => spotsOf({ a: { kind: 'Bild', file: '../a.png' } }), /kein Dateiname/);
	assert.throws(() => spotsOf({ a: { kind: 'Bild', file: 'a.mp4' } }), /Bild als/);
	assert.throws(() => spotsOf({ 'A b': { kind: 'Bild', file: 'a.png' } }), /keine Spot-ID/);
});

test('a spot marked on a page but missing from spots.json is named, once', () => {
	const spots = spotsOf({ 'fenster-band': { kind: 'Bild', page: 'fenster', file: 'fenster-band.png' } });
	const marked = [
		{ page: 'fenster.mdx', id: 'fenster-band', kind: 'Bild' },
		{ page: 'deuten.mdx', id: 'deuten-abschnitt', kind: 'Clip' },
		{ page: 'deuten.mdx', id: 'deuten-abschnitt', kind: 'Clip' },
		{ page: 'codieren.mdx', id: 'codieren-band', kind: 'Bild' },
	];
	assert.deepEqual(unlisted(spots, marked), ['codieren-band', 'deuten-abschnitt']);
	assert.deepEqual(unlisted(spots, marked.slice(0, 1)), []);
});

test('a picture is named by its id, a clip with its poster', () => {
	assert.deepEqual(namesOf({ id: 'fenster-band', kind: 'Bild' }), ['fenster-band.png']);
	assert.deepEqual(namesOf({ id: 'deuten-abschnitt', kind: 'Clip' }), ['deuten-abschnitt.mp4', 'deuten-abschnitt.webp']);
});

test('a picture line and a clip line show their spot, a stale name does not', () => {
	const picture = { id: 'fenster-band', kind: 'Bild' };
	assert.ok(shows('![Band in Überblick.](../../../../assets/lesart/fenster-band.png)', picture));
	assert.ok(!shows('![Band.](../../../../assets/lesart/fenster-01-band.png)', picture));
	assert.ok(!shows('![](../../../../assets/lesart/fenster-band.png)', picture));
	const clip = { id: 'deuten-abschnitt', kind: 'Clip' };
	const video =
		'<video src="/docs/lesart/deuten-abschnitt.mp4" poster="/docs/lesart/deuten-abschnitt.webp" controls preload="none" aria-label="Clip: x"></video>';
	assert.ok(shows(video, clip));
	assert.ok(!shows(video.replace(' preload="none"', ''), clip));
	assert.ok(!shows(video.replace(/ poster="[^"]+"/, ''), clip));
});

// The pages as they are in this repo: every marked spot shows its own media
// right under it, every medium is there, and no file is left that no spot names.
const DOCS = join(ROOT, 'src/content/docs');
const marked = spotsOnPages(DOCS);

test('every marked spot on the pages shows its media right under it', () => {
	const unshown = marked.filter((spot) => !shows(spot.next, spot)).map(({ page, id }) => `${page}: ${id}`);
	assert.deepEqual(unshown, []);
});

test('every marked spot has its files, and every file belongs to a spot', () => {
	const names = new Set(marked.flatMap(namesOf));
	const where = (name) => join(ROOT, name.endsWith('.png') ? 'src/assets/lesart' : 'public/lesart', name);
	assert.deepEqual([...names].filter((name) => !existsSync(where(name))), []);
	const present = [
		...readdirSync(join(ROOT, 'src/assets/lesart')),
		...readdirSync(join(ROOT, 'public/lesart')),
	];
	assert.deepEqual(present.filter((name) => !names.has(name)), []);
});

test('no spot id is marked twice', () => {
	const ids = marked.map(({ id }) => id);
	assert.deepEqual(ids.filter((id, at) => ids.indexOf(id) !== at), []);
});
