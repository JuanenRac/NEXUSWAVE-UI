// NEXUSWAVE-UI - public entry.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

export { StatusBadge } from "./components/StatusBadge";
export { NodeCard } from "./components/NodeCard";
export { AlarmList } from "./components/AlarmList";
export { severityLabel, severitySymbol, severityText, sortAlarms, type Alarm, type AlarmSeverity, type AlarmTexts } from "./alarms";
export { Panel, DisclosurePanel } from "./components/Panel";
export { LoadNotice } from "./components/LoadNotice";
export { LanguagePicker } from "./components/LanguagePicker";
export { LANGUAGE_NAMES } from "./languages";
export { ThemePicker } from "./theme/ThemePicker";
export { THEMES, SYSTEM, cssVariable, isChoice, resolveTheme, type Colors, type Family, type Mode, type SystemWish, type Theme } from "./theme/catalogue";
export { THEME_TEXTS, themeName, type ThemeTexts } from "./theme/texts";
export { ChainView } from "./components/ChainView";
export {
  isStageStatus,
  overallStatus,
  stagesFromMessage,
  statusLabel,
  statusSymbol,
  statusText,
  type Stage,
  type StageStatus,
} from "./chainView";
export { LANGUAGES, pickLanguage, type Language, type Texts } from "./locales/index";
