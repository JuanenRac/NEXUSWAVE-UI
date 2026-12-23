// NEXUSWAVE-UI - one node: name, role, whether it is online and its state.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

import { statusSymbol, statusText, type StageStatus } from "../chainView";
import type { Texts } from "../locales/index";
import { StatusBadge } from "./StatusBadge";

export function NodeCard(props: {
  nodeId: string;
  role: string;
  online: boolean;
  status?: StageStatus;
  texts: Texts;
}) {
  const { nodeId, role, online, texts } = props;
  // What an offline node said last is not what it is now.
  const status: StageStatus = online ? (props.status ?? "unknown") : "unknown";
  return (
    <article className="nx-panel nx-node" data-status={status}>
      <h3 className="nx-title">{nodeId}</h3>
      <span>{role}</span>
      <StatusBadge online={online} label={online ? texts.online : texts.offline} />
      <span><span aria-hidden="true">{statusSymbol(status)} </span>{statusText(status, texts)}</span>
    </article>
  );
}
