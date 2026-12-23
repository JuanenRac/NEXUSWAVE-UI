// NEXUSWAVE-UI - ordered view of the stages of a signal chain.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

import { overallStatus, statusSymbol, statusText, type Stage, type StageStatus } from "../chainView";
import type { Texts } from "../locales/index";

function State({ status, texts }: { status: StageStatus; texts: Texts }) {
  return (
    <span>
      <span aria-hidden="true">{statusSymbol(status)} </span>
      {statusText(status, texts)}
    </span>
  );
}

export function ChainView({ stages, texts }: { stages: Stage[]; texts: Texts }) {
  if (stages.length === 0) return <p className="nx-chain-empty">{texts.noChain}</p>;
  const overall = overallStatus(stages);
  return (
    <section className="nx-panel" data-status={overall}>
      <h2 className="nx-title">{texts.chain}: <State status={overall} texts={texts} /></h2>
      <ol className="nx-chain" aria-label={texts.chain}>
        {stages.map((stage) => (
          <li key={stage.nodeId} className={`nx-chain-stage nx-chain-${stage.status}`} data-status={stage.status}>
            <strong>{stage.nodeId}</strong> <span>{stage.role}</span> <State status={stage.status} texts={texts} />
          </li>
        ))}
      </ol>
    </section>
  );
}
