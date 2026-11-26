import Link from "next/link";
import { routes } from "@/lib/routes";
import { Icon, type IconName } from "./Icon";

const ITEMS: { key: string; label: string; href: string; icon: IconName }[] = [
  { key: "home", label: "Home", href: routes.home, icon: "home" },
  { key: "chat", label: "Chat", href: routes.chat, icon: "chat" },
  { key: "activities", label: "Activities", href: routes.activitiesHome, icon: "calendarStar" },
  { key: "login", label: "Login", href: routes.login, icon: "user" },
  { key: "links", label: "Useful Links", href: routes.usefulLinks, icon: "link" },
];

/** Bottom tab bar. The "Activities" tab is the active one across this prototype. */
export function BottomNav({ active = "activities" }: { active?: string }) {
  return (
    <nav aria-label="Main" className="bottom-nav">
      {ITEMS.map((item) => {
        const isActive = item.key === active;
        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`bottom-nav__item${isActive ? " is-active" : ""}`}
          >
            {isActive && item.key === "activities" ? (
              <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="16" rx="2" fill="currentColor" />
                <path d="M8 3v4M16 3v4" />
                <path d="M12 10.5l1.3 2.6 2.8.4-2 2 .5 2.8-2.6-1.4-2.6 1.4.5-2.8-2-2 2.8-.4z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="0.8" />
              </svg>
            ) : (
              <Icon name={item.icon} size={30} strokeWidth={1.7} />
            )}
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
