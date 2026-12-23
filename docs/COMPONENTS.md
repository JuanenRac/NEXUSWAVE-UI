# Components and functions

Everything is exported by `src/index.ts`. The components receive the texts and keep no state, except `ThemePicker`, which keeps the chosen theme.

| Component | Shows |
|---|---|
| `StatusBadge` | online or offline, with a shape and a text |
| `NodeCard` | one node: name, role, online and state; offline means state unknown |
| `AlarmList` | the active alarms, unacknowledged and most severe first |
| `ChainView` | the stages of a chain and its overall state |
| `Panel`, `DisclosurePanel` | a region named by its title; the second opens and closes |
| `LoadNotice` | loading, or why the data could not be read |
| `LanguagePicker` | the eight languages, each by its own name |
| `ThemePicker` | the themes and "follow the system" |

| Function or value | Use |
|---|---|
| `sortAlarms`, `severityLabel`, `severitySymbol`, `severityText` | order of alarms and how a severity is written |
| `LANGUAGE_NAMES` | each language written in itself |
| `THEMES`, `SYSTEM`, `resolveTheme`, `isChoice`, `cssVariable` | the themes, the one to paint and its variables |
| `THEME_TEXTS`, `themeName` | the texts of the theme picker |
| `overallStatus` | the most severe state of the stages |
| `statusSymbol`, `statusText`, `statusLabel` | how a state is written |
| `isStageStatus`, `stagesFromMessage` | read a `chain_status` message; an unrecognised state becomes unknown |
| `LANGUAGES`, `pickLanguage` | the eight languages; English when the language is not one of them |

Types: `Alarm`, `AlarmSeverity`, `AlarmTexts`, `Stage`, `StageStatus`, `Language`, `Texts`, `Theme`, `Family`, `Mode`, `Colors`, `SystemWish`, `ThemeTexts`.

The colours before a theme is painted are in `src/tokens.css` and the styles of the components in `src/components.css`; see [DESIGN_RULES.md](DESIGN_RULES.md).

A program that cannot depend on the package keeps a copy of the files it uses and a test that the copy has not been edited; NEXUSWAVE-STUDIO does so.
