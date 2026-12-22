// NEXUSWAVE-UI - active alarms: their order and how a severity is written.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

import type { Texts } from "./locales/index";

export type AlarmSeverity = "info" | "warning" | "critical";
export interface Alarm {
  nodeId: string;
  code: string;
  severity: AlarmSeverity;
  acknowledged: boolean;
  message?: string;
}

const RANK: Record<AlarmSeverity, number> = { info: 0, warning: 1, critical: 2 };
const SYMBOL: Record<AlarmSeverity, string> = { info: "\u2139", warning: "\u25b2", critical: "\u2716" };
const TEXT = { info: "severityInfo", warning: "severityWarning", critical: "severityCritical" } as const;

/** "symbol text", so that a severity is never only a colour. */
export function severityLabel(severity: AlarmSeverity, texts: Texts): string {
  return `${SYMBOL[severity]} ${texts[TEXT[severity]]}`;
}

/** A new list: not acknowledged first, then the most severe, then by node and code. */
export function sortAlarms(alarms: readonly Alarm[]): Alarm[] {
  return [...alarms].sort(
    (a, b) =>
      Number(a.acknowledged) - Number(b.acknowledged) ||
      RANK[b.severity] - RANK[a.severity] ||
      a.nodeId.localeCompare(b.nodeId) ||
      a.code.localeCompare(b.code),
  );
}
