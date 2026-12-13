// Copies the guide's pictures and clips from the folder Lesart's guide walks
// write (`tools/visual/out/guide/` there), by its spots.json, into this repo:
//
//   node scripts/bilder.mjs <Ordner mit spots.json>
//
// spots.json is keyed by the spot's id, the word after „Bild“ or „Clip“ in
// the page's comment `<!-- Bild <id> | … -->`. Each file takes that id as its
// name, so a page names its media by the spot above it:
//
// - a picture goes to src/assets/lesart/<id>.png (Astro turns it into WebP at
//   build), at most 1440 px wide: the column is about 720 px, so that is still
//   sharp at twice the pixels;
// - a clip goes to public/lesart/<id>.mp4 unchanged, with its first frame as
//   poster <id>.webp (needs ffmpeg).
//
// Files in those two folders that no spot names any more are removed: the
// folders hold the walks' media and nothing else. So that a partial
// spots.json cannot remove another page's media, nothing is copied or removed
// while a spot marked on a page is missing from it.

import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(import.meta.dirname, '..');
const PICTURES = join(ROOT, 'src/assets/lesart');
const CLIPS = join(ROOT, 'public/lesart');
/** The widest a picture is kept, in pixels. */
const MAX_WIDTH = 1440;
/** The file a walk writes for each kind. */
const EXTENSION = { Bild: '.png', Clip: '.mp4' };

/**
 * Every spot of spots.json as { id, page, kind, file, reason }, by id. `file`
 * is null for a spot the walks could not take; `reason` then says why.
 */
export function spotsOf(spots) {
	return Object.entries(spots)
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([id, { kind, page, file = null, reason = null }]) => {
			if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`„${id}“: keine Spot-ID`);
			if (!(kind in EXTENSION)) throw new Error(`${id}: unbekannte Art „${kind}“`);
			if (file !== null) {
				if (basename(file) !== file) throw new Error(`${id}: „${file}“ ist kein Dateiname`);
				if (extname(file) !== EXTENSION[kind]) throw new Error(`${id}: ${kind} als „${file}“`);
			}
			return { id, page, kind, file, reason };
		});
}

/** The names a spot's media take in this repo: a picture's, or a clip's and its poster's. */
export function namesOf({ id, kind }) {
	return kind === 'Bild' ? [`${id}.png`] : [`${id}.mp4`, `${id}.webp`];
}

/** Files under `dir` with one of `extensions` that are not in `names`. */
export function leftOver(dir, names, extensions) {
	if (!existsSync(dir)) return [];
	return readdirSync(dir).filter((name) => extensions.includes(extname(name)) && !names.has(name));
}

/**
 * Every marked spot on the pages under `dir` and what follows it: { page, id,
 * kind, next }, `next` the first line after the comment that is not blank.
 * A spot is `<!-- Bild <id> | … -->` in .md, wrapped in `{/* … *\/}` in .mdx.
 */
export function spotsOnPages(dir) {
	const pages = readdirSync(dir, { recursive: true }).filter((name) => /\.mdx?$/.test(name));
	return pages.sort().flatMap((page) => {
		const lines = readFileSync(join(dir, page), 'utf8').split('\n');
		return lines.flatMap((line, at) => {
			const spot = line.match(/<!--\s*(Bild|Clip)\s+([a-z0-9-]+)\s*\|/);
			if (!spot) return [];
			const next = lines.slice(at + 1).find((after) => after.trim() !== '') ?? '';
			return [{ page, kind: spot[1], id: spot[2], next: next.trim() }];
		});
	});
}

/**
 * The ids marked on the pages that spots.json lacks. A spots.json that lacks
 * one is partial: copying by it would remove that spot's media.
 */
export function unlisted(spots, marked) {
	const listed = new Set(spots.map(({ id }) => id));
	return [...new Set(marked.map(({ id }) => id))].filter((id) => !listed.has(id)).sort();
}

/** Whether `line` shows the media of the spot { id, kind }: the picture, or the clip with its poster. */
export function shows(line, { id, kind }) {
	if (kind === 'Bild') return new RegExp(`^!\\[[^\\]]+\\]\\([./]*assets/lesart/${id}\\.png\\)$`).test(line);
	return (
		line.startsWith('<video ') &&
		line.includes(` src="/docs/lesart/${id}.mp4"`) &&
		line.includes(` poster="/docs/lesart/${id}.webp"`) &&
		line.includes(' preload="none"') &&
		/ aria-label="[^"]+"/.test(line)
	);
}

/** Narrowed to MAX_WIDTH if wider; otherwise recompressed losslessly, or copied if that is not smaller. */
async function copyPicture(from, to) {
	const original = readFileSync(from);
	const image = sharp(original);
	const narrowed = (await image.metadata()).width > MAX_WIDTH;
	if (narrowed) image.resize({ width: MAX_WIDTH });
	const png = await image.png({ compressionLevel: 9, adaptiveFiltering: true }).toBuffer();
	writeFileSync(to, narrowed || png.length < original.length ? png : original);
}

async function copyClip(from, to) {
	copyFileSync(from, to);
	const frame = execFileSync('ffmpeg', ['-v', 'error', '-i', from, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-']);
	await sharp(frame).webp({ quality: 80 }).toFile(to.replace(/\.mp4$/, '.webp'));
}

/** Why the copy cannot start, as one line, or null: ffmpeg, spots.json, every spot taken and its file there. */
function whyNot(dir) {
	try {
		execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' });
	} catch {
		return 'ffmpeg fehlt: es macht die Standbilder der Clips.';
	}
	const list = join(dir, 'spots.json');
	if (!existsSync(list)) return `Keine spots.json in ${dir}.`;
	let spots;
	try {
		spots = spotsOf(JSON.parse(readFileSync(list, 'utf8')));
	} catch (error) {
		return `spots.json nicht lesbar: ${error.message}`;
	}
	const untaken = spots.filter(({ file }) => file === null).map(({ id, reason }) => `${id} (${reason ?? 'ohne Grund'})`);
	if (untaken.length > 0) return `Nicht aufgenommen: ${untaken.join(', ')}`;
	const missing = spots.filter(({ file }) => !existsSync(join(dir, file))).map(({ file }) => file);
	return missing.length > 0 ? `In ${dir} fehlen: ${missing.join(', ')}` : null;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const source = process.argv[2];
	if (!source) {
		console.error('Aufruf: node scripts/bilder.mjs <Ordner mit spots.json>');
		process.exit(1);
	}
	const dir = resolve(source);
	const problem = whyNot(dir);
	if (problem) {
		console.error(problem);
		process.exit(1);
	}
	const spots = spotsOf(JSON.parse(readFileSync(join(dir, 'spots.json'), 'utf8')));
	const marked = spotsOnPages(join(ROOT, 'src/content/docs'));
	const missing = unlisted(spots, marked);
	if (missing.length > 0) {
		console.error(`Auf den Seiten markiert, aber nicht in spots.json (nichts kopiert, nichts entfernt): ${missing.join(', ')}`);
		process.exit(1);
	}
	mkdirSync(PICTURES, { recursive: true });
	mkdirSync(CLIPS, { recursive: true });
	for (const spot of spots) {
		const from = join(dir, spot.file);
		const [name] = namesOf(spot);
		if (spot.kind === 'Bild') await copyPicture(from, join(PICTURES, name));
		else await copyClip(from, join(CLIPS, name));
		console.log(`${spot.kind} ${name}`);
	}
	const names = new Set(spots.flatMap(namesOf));
	const stale = [
		...leftOver(PICTURES, names, ['.png']).map((name) => join(PICTURES, name)),
		...leftOver(CLIPS, names, ['.mp4', '.webp']).map((name) => join(CLIPS, name)),
	];
	for (const path of stale) {
		rmSync(path);
		console.log(`entfernt ${relative(ROOT, path)}`);
	}
	const markedIds = new Set(marked.map(({ id }) => id));
	const unmarked = spots.filter(({ id }) => !markedIds.has(id)).map(({ id }) => id);
	if (unmarked.length > 0) console.warn(`Auf keiner Seite markiert: ${unmarked.join(', ')}`);
}
