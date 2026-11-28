const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const ts = require('typescript');

function renderFooter(pathname) {
    const source = fs.readFileSync(path.join(__dirname, 'index.tsx'), 'utf8');
    const code = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React, esModuleInterop: true },
    }).outputText;
    const exports = {};
    vm.runInNewContext(code, {
        exports,
        require: (id) => (id === 'next/navigation' ? { usePathname: () => pathname } : require(id)),
    });
    return renderToStaticMarkup(React.createElement(exports.default));
}

test('hides the footer on neurocats and keeps it on other pages', () => {
    assert.equal(renderFooter('/neurocats'), '');
    assert.match(renderFooter('/cats'), /<footer/);
});
