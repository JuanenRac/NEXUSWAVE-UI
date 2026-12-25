// NEXUSWAVE-UI - kept choices and language tags that are not the expected ones.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

import assert from "node:assert/strict";
import { test } from "node:test";
import { cssVariable, isChoice, LANGUAGES, pickLanguage, resolveTheme, SYSTEM, THEMES, THEME_TEXTS, themeName } from "../src/index";

const calm = { light: false, moreContrast: false };

test("only the system or a theme of the catalogue is a choice", () => {
  assert.equal(isChoice(SYSTEM), true);
  for (const theme of THEMES) assert.equal(isChoice(theme.id), true, theme.id);
  for (const bad of ["", "System", " ruby", "constructor", "__proto__", null, undefined, 0, {}, ["ruby"]]) {
    assert.equal(isChoice(bad), false, String(bad));
  }
});

test("a kept choice that is damaged paints the brand theme", () => {
  for (const bad of ["", "gone", "__proto__", "toString", null as unknown as string]) {
    assert.equal(resolveTheme(bad, calm).id, "nexuswave", String(bad));
  }
});

test("a language tag of any form gives one of the eight languages", () => {
  for (const [tag, language] of [["ES", "es"], ["zh-Hant-TW", "zh"], ["ja_JP", "ja"], ["", "en"], ["e", "en"], ["__proto__", "en"], ["xx-ES", "en"]]) {
    assert.equal(pickLanguage(tag), language, tag);
  }
});

test("every colour has its own variable name and every theme a name in every language", () => {
  for (const theme of THEMES) {
    const names = Object.keys(theme.colors).map(cssVariable);
    assert.equal(new Set(names).size, names.length);
    for (const language of Object.keys(LANGUAGES) as (keyof typeof THEME_TEXTS)[]) {
      assert.ok(themeName(theme, THEME_TEXTS[language]).trim().length > 0, `${theme.id} ${language}`);
    }
  }
});
