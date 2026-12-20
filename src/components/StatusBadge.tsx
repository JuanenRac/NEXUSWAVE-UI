// NEXUSWAVE-UI - online or offline, with text and not only colour.
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>. GPL-3.0-or-later.

export function StatusBadge({ online, label }: { online: boolean; label: string }) {
  return <span className={online ? "nx-badge nx-badge-on" : "nx-badge"}>{online ? "\u25cf" : "\u25cb"} {label}</span>;
}
