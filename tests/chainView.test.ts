// NEXUSWAVE-UI - tests of the chain view.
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
  type Stage,
} from "../src/chainView";
import { ChainView } from "../src/components/ChainView";
import { LANGUAGES } from "../src/locales/index";

const stage = (nodeId: string, status: Stage["status"]): Stage => ({ nodeId, role: "ip-mpx", status });

test("the overall status is the most severe one", () => {
  assert.equal(overallStatus([stage("a", "ok"), stage("b", "ok")]), "ok");
  assert.equal(overallStatus([stage("a", "ok"), stage("b", "unknown")]), "unknown");
  assert.equal(overallStatus([stage("a", "unknown"), stage("b", "degraded")]), "degraded");
  assert.equal(overallStatus([stage("a", "fault"), stage("b", "degraded")]), "fault");
});

test("an empty chain is unknown", () => {
  assert.equal(overallStatus([]), "unknown");
});

test("every status has a symbol and a text in every language", () => {
  assert.deepEqual(Object.keys(config.symbols).sort(), [...config.severity].sort());
  assert.equal(new Set(Object.values(config.symbols)).size, config.severity.length);
  for (const [language, texts] of Object.entries(LANGUAGES)) {
    for (const status of config.severity) {
      assert.ok(isStageStatus(status));
      assert.ok(statusLabel(status, texts).length > 2, `${language} ${status}`);
    }
  }
});

test("a state is never only a colour", () => {
  assert.equal(statusLabel("fault", LANGUAGES.en), `${statusSymbol("fault")} Fault`);
  assert.equal(statusLabel("degraded", LANGUAGES.es), `${statusSymbol("degraded")} Degradado`);
});

test("messages are converted and unknown statuses fall back to unknown", () => {
  const stages = stagesFromMessage({
    stages: [
      { node_id: "ap-1", role: "audio-processor", status: "ok" },
      { node_id: "mpx-1", role: "ip-mpx", status: "broken" },
    ],
  });
  assert.deepEqual(stages, [
    { nodeId: "ap-1", role: "audio-processor", status: "ok" },
    { nodeId: "mpx-1", role: "ip-mpx", status: "unknown" },
  ]);
});

test("the view lists the stages in order and shows the overall status", () => {
  const view = ChainView({ stages: [stage("a", "ok"), stage("b", "fault")], texts: LANGUAGES.en });
  assert.equal(view.props["data-status"], "fault");
  const [heading, list] = view.props.children;
  // The shape is a hidden span and the text follows it.
  const [shape, text] = heading.props.children[2].type(heading.props.children[2].props).props.children;
  assert.equal(shape.props["aria-hidden"], "true");
  assert.equal(text, "Fault");
  assert.deepEqual(
    list.props.children.map((item: { key: string }) => item.key),
    ["a", "b"],
  );
});

test("an empty chain shows the empty text", () => {
  const view = ChainView({ stages: [], texts: LANGUAGES.pt });
  assert.equal(view.props.children, LANGUAGES.pt.noChain);
});
