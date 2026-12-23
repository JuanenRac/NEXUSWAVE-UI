// NEXUSWAVE-UI - what the components put on screen, read from the element tree without a browser.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { AlarmList, ChainView, DisclosurePanel, LANGUAGES, LanguagePicker, LoadNotice, NodeCard, StatusBadge } from "../src/index";

const texts = LANGUAGES.en;

/** The text of an element tree; components of this package are called, none of them uses hooks. */
function textOf(node: unknown): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(" ");
  const element = node as { type: unknown; props: { children?: unknown } };
  if (typeof element.type === "function") return textOf(element.type(element.props));
  return textOf(element.props.children);
}

test("the badge says online or offline with a shape and a text", () => {
  assert.match(textOf(StatusBadge({ online: true, label: "Online" })), /\u25cf.*Online/);
  assert.match(textOf(StatusBadge({ online: false, label: "Offline" })), /\u25cb.*Offline/);
});

test("an offline node does not show the state it last had", () => {
  const card = NodeCard({ nodeId: "mpx-1", role: "ip-mpx", online: false, status: "ok", texts });
  const shown = textOf(card);
  assert.ok(shown.includes(texts.offline) && shown.includes(texts.statusUnknown));
  assert.ok(!shown.includes(texts.statusOk));
});

test("an empty list and an empty chain say so", () => {
  assert.equal(textOf(AlarmList({ alarms: [], texts })), texts.noAlarms);
  assert.equal(textOf(ChainView({ stages: [], texts })), texts.noChain);
});

test("alarms are shown with the unacknowledged one first and the code when there is no message", () => {
  const shown = textOf(AlarmList({ texts, alarms: [
    { nodeId: "a", code: "first-code", severity: "critical", acknowledged: true },
    { nodeId: "b", code: "second-code", severity: "info", acknowledged: false },
  ] }));
  assert.ok(shown.indexOf("second-code") < shown.indexOf("first-code"));
  assert.ok(shown.includes(texts.acknowledged));
});

/** Every element of a tree, the components of this package being called. */
function elements(node: unknown): { type: unknown; props: Record<string, any> }[] {
  if (Array.isArray(node)) return node.flatMap(elements);
  if (node === null || typeof node !== "object") return [];
  const element = node as { type: unknown; props: Record<string, any> };
  if (typeof element.type === "function") return elements(element.type(element.props));
  return [element, ...elements(element.props.children)];
}

test("a panel is a region named by its title and shows its content only when open", () => {
  const panel = (open: boolean) => elements(DisclosurePanel({ id: "rds", title: "RDS", open, onToggle: () => {}, showText: "Show", hideText: "Hide", children: "inside" }));
  const closed = panel(false);
  const section = closed.find((element) => element.type === "section");
  const heading = closed.find((element) => element.type === "h2");
  const button = closed.find((element) => element.type === "button");
  assert.equal(section?.props["aria-labelledby"], heading?.props.id);
  assert.equal(button?.props["aria-describedby"], heading?.props.id);
  assert.equal(button?.props["aria-expanded"], false);
  assert.ok(!textOf(DisclosurePanel({ id: "a", title: "t", open: false, onToggle: () => {}, showText: "Show", hideText: "Hide", children: "inside" })).includes("inside"));
  assert.ok(textOf(DisclosurePanel({ id: "a", title: "t", open: true, onToggle: () => {}, showText: "Show", hideText: "Hide", children: "inside" })).includes("inside"));
});

test("the language selector offers each language by its own name", () => {
  const options = elements(LanguagePicker({ label: "Language", language: "es", onChange: () => {} })).filter((element) => element.type === "option");
  assert.equal(options.length, 8);
  for (const option of options) assert.equal(option.props.lang, option.props.value);
});

test("loading is a status and a failure an alert", () => {
  assert.equal(LoadNotice({ state: "loading", text: "x" }).props.role, "status");
  assert.equal(LoadNotice({ state: "offline", text: "x" }).props.role, "alert");
});

test("the shapes of states are hidden from screen readers", () => {
  for (const tree of [StatusBadge({ online: true, label: "Online" }), NodeCard({ nodeId: "a", role: "b", online: false, texts }),
    AlarmList({ texts, alarms: [{ nodeId: "a", code: "c", severity: "warning", acknowledged: false }] })]) {
    const hidden = elements(tree).filter((element) => element.props["aria-hidden"] === "true");
    assert.ok(hidden.length > 0);
  }
});

test("an alarm offers its action only while it is not acknowledged", () => {
  const shown = textOf(AlarmList({ texts, action: (alarm) => `button-${alarm.code}`, alarms: [
    { nodeId: "a", code: "one", severity: "critical", acknowledged: false, detail: "do this", since: "noon" },
    { nodeId: "a", code: "two", severity: "info", acknowledged: true },
  ] }));
  assert.ok(shown.includes("button-one") && !shown.includes("button-two"));
  assert.ok(shown.includes("do this") && shown.includes("noon"));
});

test("the documentation names everything the package exports", () => {
  const index = readFileSync(new URL("../src/index.ts", import.meta.url), "utf8");
  const document = readFileSync(new URL("../docs/COMPONENTS.md", import.meta.url), "utf8");
  const names = [...index.matchAll(/export (?:type )?\{([^}]*)\}/g)]
    .flatMap((match) => match[1].split(","))
    .map((name) => name.replace("type ", "").trim())
    .filter((name) => name.length > 0);
  assert.ok(names.length > 10);
  for (const name of names) assert.ok(document.includes(`\`${name}\``), name);
});
