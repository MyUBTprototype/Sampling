import type { CSSProperties, ReactNode } from "react";
import { AssistantFab } from "./AssistantFab";
import { BottomNav } from "./BottomNav";
import { Header } from "./Header";

interface ScreenProps {
  children: ReactNode;
  leading?: "menu" | "back";
  backHref?: string;
  /** Vertical gap between direct children of the page body (px). */
  gap?: number;
  /** Show the floating assistant button (Activities screens do). */
  fab?: boolean;
  /** Content between the body and the bottom nav, e.g. a sticky action bar. */
  footer?: ReactNode;
}

/** Mobile app frame: sticky header, scrolling body, bottom tab bar. */
export function Screen({
  children,
  leading = "menu",
  backHref,
  gap = 20,
  fab = true,
  footer,
}: ScreenProps) {
  return (
    <div className="shell">
      <Header leading={leading} backHref={backHref} />
      <main className="app-main" style={{ "--gap": `${gap}px` } as CSSProperties}>
        {children}
      </main>
      {footer}
      {fab && <AssistantFab />}
      <BottomNav />
    </div>
  );
}
