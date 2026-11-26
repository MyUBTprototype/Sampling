import type { CSSProperties } from "react";
import { Icon, type IconName } from "./Icon";

interface PhotoPlaceholderProps {
  label: string;
  background: string;
  icon: IconName;
  /** Overall box size in px. Width is omitted for full-width blocks. */
  width?: number;
  height: number;
  radius?: number;
  iconSize?: number;
  /** Show the "Photo · label" caption (large blocks only). */
  caption?: boolean;
}

/** Grey/colour block standing in for a real event photo, as in the design. */
export function PhotoPlaceholder({
  label,
  background,
  icon,
  width,
  height,
  radius = 0,
  iconSize = 40,
  caption = true,
}: PhotoPlaceholderProps) {
  const style: CSSProperties = { background, height, borderRadius: radius, ...(width ? { width } : {}) };
  return (
    <div role="img" aria-label={`Photo placeholder: ${label}`} className="photo" style={style}>
      <Icon name={icon} size={iconSize} strokeWidth={1.5} color="rgba(255,255,255,0.55)" />
      {caption && <span className="photo__caption">Photo · {label}</span>}
    </div>
  );
}
