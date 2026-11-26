import Link from "next/link";
import { routes } from "@/lib/routes";
import { Icon } from "./Icon";

/** Round assistant button that floats just above the bottom nav. */
export function AssistantFab() {
  return (
    <div className="fab-anchor">
      <Link href={routes.assistant} aria-label="Open the Activities assistant" className="fab">
        <Icon name="ask" size={28} strokeWidth={1.9} />
      </Link>
    </div>
  );
}
