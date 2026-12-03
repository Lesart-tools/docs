// Copies the guide's pictures and clips from the folder Lesart's guide walks
// write (`tools/visual/out/guide/` there), by its spots.json, into this repo:
//
//   node scripts/bilder.mjs <Ordner mit spots.json>
//
// A picture goes to src/assets/lesart/ (Astro turns it into WebP at build),
// at most 1440 px wide: the column is about 720 px, so that is still sharp at
// twice the pixels. A clip goes to public/lesart/ unchanged, with its first
// frame as poster (<name>.webp; needs ffmpeg). The names stay as the walks
// give them: <Seite>-<nn>-<slug>, nn the spot's place on its page.

import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(import.meta.dirname, '..');
const PICTURES = join(ROOT, 'src/assets/lesart');
const CLIPS = join(ROOT, 'public/lesart');
/** The widest a picture is kept, in pixels. */
const MAX_WIDTH = 1440;

/** Every spot of spots.json as { page, kind, file }, in page order. */
export function spotsOf(spots) {
	return Object.entries(spots).flatMap(([page, list]) =>
		list.map(({ kind, file }) => {
			if (kind !== 'Bild' && kind !== 'Clip') throw new Error(`${file}: unbekannte Art „${kind}“`);
			if (basename(file) !== file) throw new Error(`${file}: kein Dateiname`);
			return { page, kind, file };
		}),
	);
}

/** Files under `dir` with one of `extensions` that no spot names. */
export function leftOver(dir, names, extensions) {
	if (!existsSync(dir)) return [];
	return readdirSync(dir).filter((name) => extensions.includes(extname(name)) && !names.has(name));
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

/** Why the copy cannot start, as one line, or null: ffmpeg, spots.json and every file it names. */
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
	const missing = spots.filter(({ file }) => !existsSync(join(dir, file))).map(({ file }) => file);
	return missing.length > 0 ? `In ${dir} fehlen: ${missing.join(', ')}` : null;
}

async function copyClip(from, to) {
	copyFileSync(from, to);
	const frame = execFileSync('ffmpeg', ['-v', 'error', '-i', from, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-']);
	await sharp(frame).webp({ quality: 80 }).toFile(to.replace(/\.mp4$/, '.webp'));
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
	mkdirSync(PICTURES, { recursive: true });
	mkdirSync(CLIPS, { recursive: true });
	for (const { kind, file } of spots) {
		const from = join(dir, file);
		if (kind === 'Bild') await copyPicture(from, join(PICTURES, file));
		else await copyClip(from, join(CLIPS, file));
		console.log(`${kind} ${file}`);
	}
	const names = new Set(spots.flatMap(({ file }) => [file, file.replace(/\.mp4$/, '.webp')]));
	const stale = [...leftOver(PICTURES, names, ['.png']), ...leftOver(CLIPS, names, ['.mp4', '.webp'])];
	if (stale.length > 0) console.warn(`Von keinem Spot genannt (löschen?): ${stale.join(', ')}`);
}
