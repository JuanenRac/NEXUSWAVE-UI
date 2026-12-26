# Changelog

## [Unreleased]

- Project manifest: maturity `functional` and evidence `simulator`, shown by the README files and the banner. Tried with automated tests and simulation, not on real hardware.
- Shared project tool: `ctest` runs with `--no-tests=error`, so a test build that registers no test fails instead of passing.
- The changelog is no longer merged with `merge=union`, which left entries repeated or in the wrong section.
- TypeScript is updated to 7.1.2.
- More tests: damaged theme choices, language tags of any form and the names of every theme in the eight languages.
- CI: a push starts the workflows only on `main`, so a pull request is no longer checked twice.

## [0.0.3] - Shared themes, panels and accessibility

- CodeQL workflow: newer pinned version of the CodeQL action.
- The project manifest and the texts of the README files (eight languages) describe what the repository does today in place of calling it a skeleton.
- README (eight languages): the quick facts give the number of automated tests. The list of repositories includes NEXUSWAVE-IOS.
- README in eight languages brought up to date with what is on `main`, generated from NEXUSWAVE-DOCS.
- Shared colour themes: the brand one (white, silver and blue) plus seven more families, dark and light, and two of high contrast, with their selector (`ThemePicker`) and its texts in the eight languages. A test checks the contrast of each.
- New components: `Panel` and `DisclosurePanel` (regions named by their title), `LoadNotice` and `LanguagePicker` (each language by its own name). `AlarmList` can show since when, what to do and an action for each alarm.
- Accessibility: the shapes that go with a state are hidden from screen readers. The colour variables have the names the themes use and the styles of the components are in `src/components.css`. Host tests only; not tried with a screen reader.

- Tests of what each component puts on screen.
- Documentation of components, installation and tests (`docs/`), with a test that every exported name is documented.

- `NodeCard` and `AlarmList` components, with the ordering of alarms (`sortAlarms`, `severityLabel`) and six new texts in the eight languages; each severity has a symbol and a text. A test checks the contrast of both themes. Host tests only; not seen in a browser.
- Screenshots in the eight READMEs, taken from the running software (`docs/screenshots/`); the captions say where the data comes from. The `Screenshots` workflow of NEXUSWAVE-DOCS takes them again.

## [0.0.2] - First release

- Deterministic tests of the limits and failure paths of the chain view: exact status spelling, order independence and input immutability of the overall status, odd statuses in messages, per-stage status in the view and the status badge.
- README (eight languages) regenerated from the shared source: the overview now states the chain view component.
- New `ChainView` component: the stages of a signal chain in order, with the overall status of the chain, each state shown with a symbol and a text and not only with colour.
- Chain view logic (`overallStatus`, `statusLabel`, `stagesFromMessage`); the order of severity, the symbols and the text keys are read from the new `src/chainView.config.json` file.
- Six new texts (chain, the four statuses and the empty chain) in the eight languages, with styles for the chain stages.
- Tests of the chain view logic and component, all deterministic and without hardware.
- The project manifest states its level of evidence (`evidence`: `none`, nothing has been shown to work on a bench or in use) and whether the repository depends on hardware (`hardware_bound`: `false`).

### Changed

- The banner has the same composition as in the sister ecosystem: the emblem on the left, the name, the group and the technologies.
- The name and e-mail of the author are now in the file headers and in an author section of the README in the eight languages.
- The shared validator requires `evidence` and `hardware_bound` in the project manifest.
- The workflows use the newer pinned versions of the actions they call.

## [0.0.1]

- Repository skeleton: manifest, documentation in eight languages, shared checks and CI.
- Shared web components and design rules: first minimal structure with its tests.
