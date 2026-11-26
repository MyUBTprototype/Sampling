import Link from "next/link";
import { DateBadge } from "@/components/DateBadge";
import { Icon, type IconName } from "@/components/Icon";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Screen } from "@/components/Screen";
import { SearchBar } from "@/components/SearchBar";
import { TagRow } from "@/components/Tag";
import { activities, featured } from "@/lib/activities";
import { routes } from "@/lib/routes";
import { student } from "@/lib/student";

const categories: { label: string; icon: IconName; href: string }[] = [
  { label: "Hackathons", icon: "code", href: routes.browse },
  { label: "Workshops", icon: "workshop", href: routes.browse },
  { label: "Competitions", icon: "trophy", href: routes.browse },
  { label: "Volunteering", icon: "heart", href: routes.browse },
  { label: "Uni Events", icon: "building", href: routes.browse },
  { label: "Part-time Jobs", icon: "briefcase", href: routes.browse },
  { label: "Trips & Travel", icon: "plane", href: routes.tripsAndTravel },
  { label: "Clubs", icon: "flag", href: routes.browse },
];

const more: { label: string; icon: IconName; href: string }[] = [
  { label: "Calendar", icon: "calendar", href: routes.calendar },
  { label: "Trips & Travel", icon: "plane", href: routes.tripsAndTravel },
  { label: "Achievements", icon: "medal", href: routes.achievements },
  { label: "All activities", icon: "grid", href: routes.allActivities },
];

function TileGrid({ items }: { items: typeof categories }) {
  return (
    <div className="tile-grid">
      {items.map((item) => (
        <Link key={item.label} href={item.href} className="card tile">
          <Icon name={item.icon} size={26} />
          <span>{item.label}</span>
        </Link>
      ))}
    </div>
  );
}

export default function ActivitiesHome() {
  const upcoming = activities.filter((a) => a.badge && a.timeAndPlace);

  return (
    <Screen>
      <div className="welcome">
        <span className="welcome__hello">Welcome back,</span>
        <span className="welcome__name">{student.firstName}</span>
        <span className="welcome__program">
          <Icon name="graduation" size={16} strokeWidth={2} />
          {student.program} · {student.college}
        </span>
      </div>

      <SearchBar placeholder="Search activities, clubs, opportunities" />

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">Upcoming activities</h2>
          <Link href={routes.browse} className="section__link">
            View all
          </Link>
        </div>
        <div className="stack-12">
          {upcoming.map((a) => (
            <Link key={a.slug} href={routes.activity(a.slug)} className="card upcoming">
              <DateBadge day={a.badge!.day} monthYear={a.badge!.monthYear} />
              <span className="upcoming__body">
                <span className="upcoming__title">{a.title}</span>
                <span className="upcoming__meta">{a.timeAndPlace}</span>
                <span>
                  <TagRow labels={[{ label: a.detail?.tags[0] ?? a.typeLabel }]} />
                </span>
              </span>
              <Icon name="chevronRight" size={20} strokeWidth={2} />
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">Featured opportunities</h2>
        </div>
        <div className="h-scroll">
          {featured.map((f) => (
            <Link key={f.slug} href={routes.activity(f.slug)} className="card featured">
              <PhotoPlaceholder label={f.title} background={f.photo.background} icon={f.photo.icon} height={130} />
              <span className="featured__body">
                <TagRow labels={f.tags} />
                <span className="featured__title">{f.title}</span>
                <span className="featured__meta">{f.meta}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">Categories</h2>
        </div>
        <TileGrid items={categories} />
      </section>

      <div className="quick-grid">
        <Link href={routes.myApplications} className="card quick">
          <Icon name="clipboard" size={26} strokeWidth={1.8} />
          <span className="quick__title">My applications</span>
          <span className="quick__meta">{student.applicationsInProgress} in progress</span>
        </Link>
        <Link href={routes.suggestActivity} className="card quick quick--primary">
          <Icon name="bulb" size={26} strokeWidth={1.8} color="#FFFFFF" />
          <span className="quick__title">Suggest an activity</span>
          <span className="quick__meta">Share your idea</span>
        </Link>
      </div>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">More in Activities</h2>
        </div>
        <TileGrid items={more} />
      </section>
    </Screen>
  );
}
