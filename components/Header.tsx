import Link from "next/link";
import { routes } from "@/lib/routes";
import { Icon } from "./Icon";

interface HeaderProps {
  /** `menu` shows the hamburger; `back` shows a back arrow to `backHref`. */
  leading?: "menu" | "back";
  backHref?: string;
}

export function Header({ leading = "menu", backHref = routes.activitiesHome }: HeaderProps) {
  return (
    <header className="app-header">
      {leading === "back" ? (
        <Link href={backHref} aria-label="Back" className="app-header__action app-header__action--start">
          <Icon name="back" size={28} strokeWidth={2.6} />
        </Link>
      ) : (
        <Link href={routes.menu} aria-label="Menu" className="app-header__action app-header__action--start">
          <Icon name="menu" size={30} strokeWidth={3} />
        </Link>
      )}

      <div className="app-header__logo">
        <span className="app-header__wordmark">UBT</span>
        <span className="app-header__rule" />
        <span dir="rtl" className="app-header__ar">جامعة الأعمال و التكنولوجيا</span>
        <span className="app-header__en">UNIVERSITY OF BUSINESS AND TECHNOLOGY</span>
      </div>

      <Link href={routes.notifications} aria-label="Notifications" className="app-header__action app-header__action--end">
        <Icon name="bell" size={30} />
        <span className="app-header__dot" />
      </Link>
    </header>
  );
}
