# Components and functions

Everything is exported by `src/index.ts`. The components use no hooks and keep no state; they receive the texts.

| Component | Shows |
|---|---|
| `StatusBadge` | online or offline, with a shape and a text |
| `NodeCard` | one node: name, role, online and state; offline means state unknown |
| `AlarmList` | the active alarms, unacknowledged and most severe first |
| `ChainView` | the stages of a chain and its overall state |

| Function or value | Use |
|---|---|
| `sortAlarms`, `severityLabel` | order of alarms and how a severity is written |
| `overallStatus` | the most severe state of the stages |
| `statusSymbol`, `statusText`, `statusLabel` | how a state is written |
| `isStageStatus`, `stagesFromMessage` | read a `chain_status` message; an unrecognised state becomes unknown |
| `LANGUAGES`, `pickLanguage` | the eight languages; English when the language is not one of them |

Types: `Alarm`, `AlarmSeverity`, `Stage`, `StageStatus`, `Language`, `Texts`.

The styles are in `src/tokens.css`; see [DESIGN_RULES.md](DESIGN_RULES.md).
