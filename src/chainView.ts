// NEXUSWAVE-UI - state of a signal chain, shown with a symbol and a text and not only with colour.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

import config from "./chainView.config.json";
import type { Texts } from "./locales/index";

export type StageStatus = "ok" | "unknown" | "degraded" | "fault";
export interface Stage {
  nodeId: string;
  role: string;
  status: StageStatus;
}

const SEVERITY = config.severity as StageStatus[];

export function isStageStatus(value: string): value is StageStatus {
  return (SEVERITY as string[]).includes(value);
}

/** The most severe status of the chain; an empty chain is unknown. */
export function overallStatus(stages: Stage[]): StageStatus {
  if (stages.length === 0) return "unknown";
  return stages.reduce<StageStatus>(
    (worst, stage) => (SEVERITY.indexOf(stage.status) > SEVERITY.indexOf(worst) ? stage.status : worst),
    "ok",
  );
}

export function statusSymbol(status: StageStatus): string {
  return config.symbols[status];
}

export function statusText(status: StageStatus, texts: Texts): string {
  return texts[config.textKeys[status] as keyof Texts];
}

/** "symbol text", for example "\u25b2 Degraded". */
export function statusLabel(status: StageStatus, texts: Texts): string {
  return `${statusSymbol(status)} ${statusText(status, texts)}`;
}

/** Converts the stages of a chain_status message (snake case) to the stages of the view. */
export function stagesFromMessage(message: { stages: { node_id: string; role: string; status: string }[] }): Stage[] {
  return message.stages.map((stage) => ({
    nodeId: stage.node_id,
    role: stage.role,
    status: isStageStatus(stage.status) ? stage.status : "unknown",
  }));
}
