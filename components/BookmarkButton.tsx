"use client";

import { useState } from "react";
import { Icon } from "./Icon";

/** Save toggle that sits on the hero photo of the details screen. */
export function BookmarkButton() {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      aria-label={saved ? "Remove from saved activities" : "Save activity"}
      aria-pressed={saved}
      onClick={() => setSaved((s) => !s)}
      className="bookmark"
    >
      <Icon name="bookmark" size={20} strokeWidth={2} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
