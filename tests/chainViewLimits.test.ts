// NEXUSWAVE-UI - tests of the limits and failure paths of the chain view.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

import assert from "node:assert/strict";
import { test } from "node:test";
import config from "../src/chainView.config.json";
import {
  isStageStatus,
  overallStatus,
  stagesFromMessage,
  statusLabel,
  statusSymbol,
  statusText,
  type Stage,
  type StageStatus,
} from "../src/chainView";
import { ChainView } from "../src/components/ChainView";
import { StatusBadge } from "../src/components/StatusBadge";
import { LANGUAGES } from "../src/locales/index";

const stage = (nodeId: string, status: StageStatus): Stage => ({ nodeId, role: "ip-mpx", status });

test("only the four known statuses are accepted, with exact spelling", () => {
  for (const status of config.severity) assert.equal(isStageStatus(status), true);
  for (const bad of ["", " ok", "ok ", "OK", "Fault", "constructor", "toString", "__proto__", "length", "0"]) {
    assert.equal(isStageStatus(bad), false, JSON.stringify(bad));
  }
});

test("a single stage gives its own status, whatever it is", () => {
  for (const status of config.severity as StageStatus[]) {
    assert.equal(overallStatus([stage("a", status)]), status);
  }
});

test("the overall status does not depend on the order of the stages", () => {
  const all = (config.severity as StageStatus[]).map((status, index) => stage(`n${index}`, status));
  assert.equal(overallStatus(all), "fault");
  assert.equal(overallStatus([...all].reverse()), "fault");
  assert.equal(overallStatus(all.slice(0, 3)), "degraded");
  assert.equal(overallStatus([...all.slice(0, 3)].reverse()), "degraded");
});

test("the overall status leaves its input untouched", () => {
  const stages = [stage("a", "fault"), stage("b", "ok")];
  const copy = structuredClone(stages);
  overallStatus(stages);
  assert.deepEqual(stages, copy);
});

test("a long chain with one fault at the end is a fault", () => {
  const stages = Array.from({ length: 500 }, (_, index) => stage(`n${index}`, "ok"));
  assert.equal(overallStatus(stages), "ok");
  stages[499] = stage("n499", "fault");
  assert.equal(overallStatus(stages), "fault");
});

test("every status text exists in every language and differs between statuses", () => {
  for (const [language, texts] of Object.entries(LANGUAGES)) {
    const written = (config.severity as StageStatus[]).map((status) => statusText(status, texts));
    assert.ok(written.every((text) => typeof text === "string" && text.length > 0), language);
    assert.equal(new Set(written).size, written.length, language);
  }
});

test("the label is the symbol, one space and the text", () => {
  for (const status of config.severity as StageStatus[]) {
    assert.equal(statusLabel(status, LANGUAGES.de), `${statusSymbol(status)} ${statusText(status, LANGUAGES.de)}`);
  }
});

test("an empty message gives no stages", () => {
  assert.deepEqual(stagesFromMessage({ stages: [] }), []);
});

test("messages keep their order and every odd status becomes unknown", () => {
  const odd = ["", "OK", "constructor", "__proto__", "ok "];
  const stages = stagesFromMessage({
    stages: [
      ...odd.map((status, index) => ({ node_id: `n${index}`, role: "r", status })),
      { node_id: "last", role: "r", status: "degraded" },
    ],
  });
  assert.deepEqual(
    stages.map((item) => item.nodeId),
    ["n0", "n1", "n2", "n3", "n4", "last"],
  );
  assert.deepEqual(
    stages.map((item) => item.status),
    ["unknown", "unknown", "unknown", "unknown", "unknown", "degraded"],
  );
});

test("a message with unknown statuses only is an unknown chain", () => {
  const stages = stagesFromMessage({ stages: [{ node_id: "a", role: "r", status: "weird" }] });
  assert.equal(overallStatus(stages), "unknown");
});

test("the view marks each stage with its own status and the empty chain has no panel", () => {
  const view = ChainView({ stages: [stage("a", "degraded"), stage("b", "ok")], texts: LANGUAGES.fr });
  assert.equal(view.props["data-status"], "degraded");
  const list = view.props.children[1];
  assert.deepEqual(
    list.props.children.map((item: { props: { "data-status": string } }) => item.props["data-status"]),
    ["degraded", "ok"],
  );
  const empty = ChainView({ stages: [], texts: LANGUAGES.fr });
  assert.equal(empty.props["data-status"], undefined);
});

test("the badge shows a different symbol and class for online and offline", () => {
  const on = StatusBadge({ online: true, label: "x" });
  const off = StatusBadge({ online: false, label: "x" });
  assert.notEqual(on.props.children[0].props.children, off.props.children[0].props.children);
  assert.match(on.props.className, /nx-badge-on/);
  assert.doesNotMatch(off.props.className, /nx-badge-on/);
});
