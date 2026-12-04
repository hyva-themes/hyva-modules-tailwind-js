/**
 * Hyvä Themes - https://hyva.io
 * Copyright © Hyvä Themes. All rights reserved.
 * See COPYING.txt for license details.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { compile } from "tailwindcss";

const __dirname = dirname(fileURLToPath(import.meta.url));
const cssDir = resolve(__dirname, "../css");
const req = createRequire(import.meta.url);

const loadStylesheet = async (id, base) => {
    let file;
    if (id.startsWith(".")) {
        file = resolve(base, id);
    } else {
        try {
            file = req.resolve(`${id}/index.css`);
        } catch {
            file = req.resolve(id);
        }
    }
    const content = await readFile(file, "utf8");
    return { content, base: dirname(file) };
};

const build = async (candidates = []) => {
    const result = await compile('@import "tailwindcss"; @import "./index.css";', {
        base: cssDir,
        loadStylesheet,
    });
    return result.build(candidates);
};

test("css builds without errors", async () => {
    const css = await build();
    assert.ok(css.length > 0, "build should produce output");
});

test("prose-headings variant scopes utilities to heading elements", async () => {
    const css = await build(["prose-headings:font-bold"]);
    assert.ok(
        css.includes(":where(h1, h2, h3, h4, h5, h6)"),
        "should scope to heading elements"
    );
});

test("transparency-safe wraps utilities in the reduced transparency query", async () => {
    const css = await build(["transparency-safe:backdrop-blur-md"]);
    assert.ok(
        css.includes("prefers-reduced-transparency: no-preference"),
        "should only apply without a reduced transparency preference"
    );
});

test("transparency-reduce applies when reduced transparency is asked", async () => {
    const css = await build(["transparency-reduce:bg-white"]);
    assert.ok(
        css.includes("prefers-reduced-transparency: reduce"),
        "should only apply with a reduced transparency preference"
    );
});

test("stack places every child in the same grid cell", async () => {
    const css = await build(["stack"]);
    assert.ok(css.includes("grid-area: 1/1"), "should stack the children");
});

test("flex-wrap-balance falls back to a plain wrap", async () => {
    const css = await build(["flex-wrap-balance"]);
    assert.ok(
        css.indexOf("flex-wrap: wrap") < css.indexOf("flex-wrap: balance"),
        "balance should follow the plain wrap"
    );
});

test("list-none hides the Safari details marker", async () => {
    const css = await build(["list-none"]);
    assert.ok(css.includes("::-webkit-details-marker"), "should hide the marker");
});

test("transition-transform also transitions visibility", async () => {
    const css = await build(["transition-transform"]);
    assert.ok(
        css.includes("transition-property: transform, translate, scale, rotate, visibility"),
        "should add visibility to the transitioned properties"
    );
});

test("checkboxes and radios get a pointer cursor, and not-allowed when disabled", async () => {
    const css = await build();
    const controls = css.slice(
        css.indexOf(':is([type="checkbox"], [type="radio"]'),
        css.indexOf(':is([type="checkbox"], .form-checkbox)')
    );
    assert.ok(controls.includes("cursor: pointer;"), "enabled controls should show a pointer cursor");
    assert.match(
        controls,
        /&:disabled\s*\{[^}]*cursor: not-allowed;/,
        "disabled controls should show a not-allowed cursor"
    );
});

test("disabled text fields get a not-allowed cursor, read only fields do not", async () => {
    const css = await build();
    assert.match(
        css,
        /&:disabled\s*\{\s*cursor: not-allowed;\s*\}/,
        "disabled text fields should show a not-allowed cursor"
    );
    assert.doesNotMatch(
        css,
        /\[readonly\]:not\(:focus\)\)\s*\{[^}]*cursor/,
        "read only text fields should keep the default cursor"
    );
});
