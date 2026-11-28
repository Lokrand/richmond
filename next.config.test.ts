const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const ts = require('typescript');

function imagePatterns(storageUrl) {
    const source = readFileSync(path.join(process.cwd(), 'next.config.ts'), 'utf8');
    const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
    const exports = {};
    vm.runInNewContext(code, { exports, URL, process: { env: { NEXT_PUBLIC_BASE_S3_URL: storageUrl } } });
    return exports.default.images.remotePatterns;
}

test('allows images from the configured storage and the existing production host', () => {
    const patterns = imagePatterns('https://richmond-s3-api.akorz.duckdns.org');
    assert.equal(patterns[0].hostname, 'richmond-s3-api.akorz.duckdns.org');
    assert.equal(patterns[0].pathname, '/**');
    assert.equal(patterns[1].hostname, 'richmond-s3.akorz.duckdns.org');
});

test('allows the default local image storage', () => {
    const pattern = imagePatterns(undefined)[0];
    assert.equal(pattern.origin, 'http://localhost:9900');
});
