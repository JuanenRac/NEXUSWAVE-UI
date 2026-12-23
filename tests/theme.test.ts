// NEXUSWAVE-UI - tests of the themes and their contrast.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { cssVariable, resolveTheme, SYSTEM, THEMES, THEME_TEXTS, themeName, LANGUAGES, LANGUAGE_NAMES, type Colors } from "../src/index";

/** Relative luminance and contrast ratio as WCAG 2 defines them. */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const channel = parseInt(hex.slice(at, at + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

test("the catalogue has many themes, each family dark and light, and two of high contrast", () => {
  assert.equal(THEMES.length, 18);
  assert.equal(new Set(THEMES.map((theme) => theme.id)).size, THEMES.length);
  for (const family of new Set(THEMES.map((theme) => theme.family))) {
    assert.deepEqual(THEMES.filter((theme) => theme.family === family).map((theme) => theme.mode), ["dark", "light"], family);
  }
  assert.deepEqual(THEMES.filter((theme) => theme.highContrast).map((theme) => theme.id), ["contrast-dark", "contrast-light"]);
  assert.equal(THEMES[0].id, "nexuswave");
});

test("every theme reaches the contrast of level AA, and the high contrast ones level AAA", () => {
  const readable: (keyof Colors)[] = ["text", "muted", "accent", "ok", "warn", "error"];
  for (const { id, colors, highContrast } of THEMES) {
    for (const value of Object.values(colors)) assert.match(value, /^#[0-9A-F]{6}$/, id);
    const minimum = highContrast ? 7 : 4.5;
    for (const ground of ["bg", "panel"] as const) {
      for (const name of readable) assert.ok(contrast(colors[name], colors[ground]) >= minimum, `${id}: ${name} on ${ground}`);
      // Borders of panels and fields.
      assert.ok(contrast(colors.line, colors[ground]) >= 3, `${id}: line on ${ground}`);
    }
    assert.ok(contrast(colors.onAccent, colors.accent) >= minimum, `${id}: onAccent`);
  }
});

test("following the system paints the brand theme, or high contrast when it is asked for", () => {
  assert.equal(resolveTheme(SYSTEM, { light: false, moreContrast: false }).id, "nexuswave");
  assert.equal(resolveTheme(SYSTEM, { light: true, moreContrast: false }).id, "nexuswave-light");
  assert.equal(resolveTheme(SYSTEM, { light: false, moreContrast: true }).id, "contrast-dark");
  assert.equal(resolveTheme(SYSTEM, { light: true, moreContrast: true }).id, "contrast-light");
  assert.equal(resolveTheme("ruby", { light: true, moreContrast: true }).id, "ruby");
  assert.equal(resolveTheme("gone", { light: false, moreContrast: false }).id, "nexuswave");
});

test("the picker has every text in the eight languages and no two themes share a name", () => {
  const keys = Object.keys(THEME_TEXTS.en);
  assert.deepEqual(Object.keys(THEME_TEXTS).sort(), Object.keys(LANGUAGES).sort());
  for (const [language, texts] of Object.entries(THEME_TEXTS)) {
    assert.deepEqual(Object.keys(texts), keys, language);
    assert.ok(Object.values(texts).every((text) => text.length > 0), language);
    for (const mode of ["dark", "light"]) {
      const names = THEMES.filter((theme) => theme.mode === mode).map((theme) => themeName(theme, texts));
      assert.equal(new Set(names).size, names.length, `${language} ${mode}`);
    }
  }
});

const read = (path: string): string => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");

test("the colours before a theme is painted are those of the brand theme, and the styles use no other variable", () => {
  const css = read("tokens.css");
  const [dark, light] = css.split("@media (prefers-color-scheme: light)");
  for (const [block, theme] of [[dark, THEMES[0]], [light, THEMES[1]]] as const) {
    for (const [name, value] of Object.entries(theme.colors)) assert.ok(block.includes(`${cssVariable(name)}: ${value};`), `${theme.id}: ${name}`);
  }
  const given = Object.keys(THEMES[0].colors).map(cssVariable);
  for (const file of ["tokens.css", "components.css"]) {
    for (const used of read(file).matchAll(/var\((--nx-[a-z-]+)\)/g)) assert.ok(given.includes(used[1]), used[1]);
  }
});

test("the language selector names the eight languages of the texts", () => {
  assert.deepEqual(Object.keys(LANGUAGE_NAMES), Object.keys(LANGUAGES));
  assert.equal(new Set(Object.values(LANGUAGE_NAMES)).size, 8);
});
