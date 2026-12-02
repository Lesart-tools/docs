import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { findLeaks } from './guard.mjs';

/** A folder laid out from { 'path/in/it': 'content' }. */
function folder(files) {
	const root = mkdtempSync(join(tmpdir(), 'guard-'));
	for (const [path, content] of Object.entries(files)) {
		mkdirSync(join(root, path, '..'), { recursive: true });
		writeFileSync(join(root, path), content);
	}
	return root;
}

test('a page holding the address is found, the others are not', () => {
	const root = folder({
		'src/content/docs/a.md': 'Adresse: relay.example.org eintragen.',
		'src/content/docs/b.md': 'Adresse bekommst du direkt.',
	});
	assert.deepEqual(findLeaks(root, 'relay.example.org'), ['src/content/docs/a.md']);
});

test('the address is found whatever its case, as a host name is', () => {
	const root = folder({ 'dist/index.html': '<a href="https://Relay.Example.ORG">x</a>' });
	assert.deepEqual(findLeaks(root, 'relay.example.org'), ['dist/index.html']);
});

test('dependencies and git’s own folder are not read', () => {
	const root = folder({
		'node_modules/some-package/README.md': 'relay.example.org',
		'.git/COMMIT_EDITMSG': 'relay.example.org',
		'src/content/docs/a.md': 'relay.example.org',
	});
	assert.deepEqual(findLeaks(root, 'relay.example.org'), ['src/content/docs/a.md']);
});

/** The guard as the build runs it, on `root`, with only the given environment. */
function guard(root, env) {
	const run = spawnSync(process.execPath, [join(import.meta.dirname, 'guard.mjs'), root], {
		env,
		encoding: 'utf8',
	});
	return { status: run.status, output: run.stdout + run.stderr };
}

test('the build fails on a page holding the address, naming the page but not the address', () => {
	const root = folder({ 'dist/a/index.html': 'relay.example.org' });
	const run = guard(root, { RELAY_ADDRESS: 'relay.example.org' });
	assert.equal(run.status, 1);
	assert.match(run.output, /dist\/a\/index\.html/);
	assert.doesNotMatch(run.output, /relay\.example\.org/i);
});

test('in CI the build fails when the address is missing, rather than pass unchecked', () => {
	const root = folder({ 'dist/index.html': 'nichts' });
	assert.equal(guard(root, { CI: 'true' }).status, 1);
	assert.equal(guard(root, { CI: 'true', RELAY_ADDRESS: '  ' }).status, 1);
});

test('the build passes when no page holds the address, and locally without one, with a warning', () => {
	const root = folder({ 'dist/index.html': 'nichts' });
	assert.equal(guard(root, { CI: 'true', RELAY_ADDRESS: 'relay.example.org' }).status, 0);
	const local = guard(root, {});
	assert.equal(local.status, 0);
	assert.match(local.output, /RELAY_ADDRESS fehlt/);
});
