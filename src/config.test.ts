const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const ts = require('typescript');

function loadConfig(apiUrl) {
    const source = fs.readFileSync(path.join(__dirname, 'config.ts'), 'utf8');
    const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
    const exports = {};
    class ApiClient { constructor(config) { this.config = config; } }
    const client = { CatApi: ApiClient, Configuration: ApiClient, FileApi: ApiClient, HealthApi: ApiClient, PostApi: ApiClient, UserApi: ApiClient };
    vm.runInNewContext(code, {
        exports,
        process: { env: { NEXT_PUBLIC_API_URL: apiUrl } },
        require: (id) => (id === './client' ? client : {}),
    });
    return exports;
}

test('uses the documented local API port when no URL is configured', () => {
    const config = loadConfig(undefined);
    assert.equal(config.API_URL, 'http://localhost:8080');
    assert.equal(config.catApi.config.config.basePath, config.API_URL);
});

test('uses the configured API URL when provided', () => {
    assert.equal(loadConfig('https://api.example.com').API_URL, 'https://api.example.com');
});

test('uses the original GIF for every display size', () => {
    const config = loadConfig(undefined);
    const image = { type: 'image/gif', originalUrl: 'https://example.com/animated', previewUrl: 'https://example.com/preview.jpg', thumbnailUrl: 'https://example.com/thumb.jpg' };
    for (const quality of ['original', 'preview', 'thumbnail']) {
        assert.equal(config.getImagePath(image, quality), image.originalUrl);
    }
    assert.equal(config.getImagePath({ originalUrl: 'https://example.com/cat.GIF?token=1', thumbnailUrl: 'https://example.com/thumb.jpg' }, 'thumbnail'), 'https://example.com/cat.GIF?token=1');
});

test('keeps thumbnails for ordinary photos and falls back if a GIF original is missing', () => {
    const config = loadConfig(undefined);
    assert.equal(config.getImagePath({ type: 'image/jpeg', originalUrl: '/cat.jpg', thumbnailUrl: '/thumb.jpg' }, 'thumbnail'), '/thumb.jpg');
    assert.equal(config.getImagePath({ type: 'image/gif', thumbnailUrl: '/thumb.jpg' }, 'thumbnail'), '/thumb.jpg');
});
