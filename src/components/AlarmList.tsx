// NEXUSWAVE-UI - list of the active alarms.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

import { severityLabel, sortAlarms, type Alarm } from "../alarms";
import type { Texts } from "../locales/index";

export function AlarmList({ alarms, texts }: { alarms: readonly Alarm[]; texts: Texts }) {
  if (alarms.length === 0) return <p className="nx-alarms-empty">{texts.noAlarms}</p>;
  return (
    <ul className="nx-alarms" aria-label={texts.alarms}>
      {sortAlarms(alarms).map((alarm) => (
        <li
          key={`${alarm.nodeId}/${alarm.code}`}
          className={`nx-alarm nx-alarm-${alarm.severity}${alarm.acknowledged ? " nx-alarm-acknowledged" : ""}`}
        >
          <span>{severityLabel(alarm.severity, texts)}</span> <strong>{alarm.nodeId}</strong>{" "}
          <span>{alarm.message ?? alarm.code}</span>
          {alarm.acknowledged ? <em> ({texts.acknowledged})</em> : null}
        </li>
      ))}
    </ul>
  );
}
