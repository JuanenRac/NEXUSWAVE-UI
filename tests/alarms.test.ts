// NEXUSWAVE-UI - tests of the alarm list, the node card and the contrast of the themes.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { severityLabel, sortAlarms, type Alarm } from "../src/alarms";
import { AlarmList } from "../src/components/AlarmList";
import { NodeCard } from "../src/components/NodeCard";
import { LANGUAGES } from "../src/locales/index";

const alarm = (nodeId: string, severity: Alarm["severity"], acknowledged = false): Alarm => ({
  nodeId,
  code: "temperature",
  severity,
  acknowledged,
});

test("alarms are ordered by acknowledgement, severity and node, without changing the input", () => {
  const input = [alarm("c", "info"), alarm("b", "critical", true), alarm("b", "warning"), alarm("a", "warning")];
  const copy = [...input];
  assert.deepEqual(
    sortAlarms(input).map((item) => `${item.nodeId} ${item.severity}`),
    ["a warning", "b warning", "c info", "b critical"],
  );
  assert.deepEqual(input, copy);
});

test("every severity has a symbol and a text in every language", () => {
  for (const texts of Object.values(LANGUAGES)) {
    const labels = (["info", "warning", "critical"] as const).map((severity) => severityLabel(severity, texts));
    assert.equal(new Set(labels.map((label) => label.split(" ")[0])).size, 3);
    assert.ok(labels.every((label) => label.length > 2));
  }
});

test("the list shows the empty text or one item per alarm", () => {
  assert.equal(AlarmList({ alarms: [], texts: LANGUAGES.es }).props.children, LANGUAGES.es.noAlarms);
  const list = AlarmList({ alarms: [alarm("a", "info"), alarm("b", "critical")], texts: LANGUAGES.en });
  assert.deepEqual(
    list.props.children.map((item: { key: string }) => item.key),
    ["b/temperature", "a/temperature"],
  );
});

test("an offline node has an unknown state", () => {
  const props = { nodeId: "mpx-1", role: "ip-mpx", status: "ok" as const, texts: LANGUAGES.en };
  assert.equal(NodeCard({ ...props, online: true }).props["data-status"], "ok");
  assert.equal(NodeCard({ ...props, online: false }).props["data-status"], "unknown");
});

function colours(block: string): Record<string, string> {
  return Object.fromEntries([...block.matchAll(/(--nx-[a-z-]+):\s*([^;]+);/g)].map((found) => [found[1], found[2].trim()]));
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const part = parseInt(hex.slice(at, at + 2), 16) / 255;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test("text and accent can be read over the background and the panels in both themes", () => {
  const css = readFileSync(new URL("../src/tokens.css", import.meta.url), "utf8");
  const [dark, light] = css.split("@media (prefers-color-scheme: light)");
  const darkTheme = colours(dark);
  const lightTheme = { ...darkTheme, ...colours(light.slice(0, light.indexOf("body {"))) };
  for (const [name, theme] of Object.entries({ dark: darkTheme, light: lightTheme })) {
    const value = (token: string): string => {
      const text = theme[token];
      return text.startsWith("var(") ? value(text.slice(4, -1)) : text;
    };
    for (const front of ["--nx-text", "--nx-accent"]) {
      for (const back of ["--nx-bg", "--nx-panel"]) {
        const [low, high] = [luminance(value(front)), luminance(value(back))].sort((a, b) => a - b);
        const ratio = (high + 0.05) / (low + 0.05);
        assert.ok(ratio >= 4.5, `${name}: ${front} on ${back} is ${ratio.toFixed(2)}`);
      }
    }
  }
});
