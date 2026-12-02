import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Folders that hold no page: dependencies and git's own. */
const SKIPPED = new Set(['node_modules', '.git']);

/** Every file under `root` whose text holds `address` in any case, as paths relative to `root`. */
export function findLeaks(root, address) {
	const needle = address.toLowerCase();
	const leaks = [];
	const walk = (dir) => {
		for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
			const path = dir ? `${dir}/${entry.name}` : entry.name;
			if (entry.isDirectory()) {
				if (!SKIPPED.has(entry.name)) walk(path);
			} else if (entry.isFile() && readFileSync(join(root, path), 'utf8').toLowerCase().includes(needle)) {
				leaks.push(path);
			}
		}
	};
	walk('');
	return leaks.sort();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const root = resolve(process.argv[2] ?? join(import.meta.dirname, '..'));
	const address = (process.env.RELAY_ADDRESS ?? '').trim();
	if (!address) {
		console.error('RELAY_ADDRESS fehlt: die Seiten sind nicht auf die Adresse des Sitzungsservers geprüft.');
		process.exit(process.env.CI ? 1 : 0);
	}
	const leaks = findLeaks(root, address);
	if (leaks.length > 0) {
		console.error('Die Adresse des Sitzungsservers steht in:');
		for (const path of leaks) console.error(`  ${path}`);
		process.exit(1);
	}
}
