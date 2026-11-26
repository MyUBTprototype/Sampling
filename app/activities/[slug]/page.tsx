import Link from "next/link";
import { notFound } from "next/navigation";
import { BookmarkButton } from "@/components/BookmarkButton";
import { Icon, type IconName } from "@/components/Icon";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Screen } from "@/components/Screen";
import { TagRow } from "@/components/Tag";
import { activities, getActivity } from "@/lib/activities";
import { routes } from "@/lib/routes";

export function generateStaticParams() {
  return activities.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const activity = getActivity(slug);
  return { title: activity ? `${activity.title} · UBT Activities` : "Activity · UBT Activities" };
}

function InfoRow({ icon, children, alert = false }: { icon: IconName; children: React.ReactNode; alert?: boolean }) {
  return (
    <div className={`info-row${alert ? " info-row--alert" : ""}`}>
      <span className="info-row__icon">
        <Icon name={icon} size={20} strokeWidth={1.9} />
      </span>
      <span>{children}</span>
    </div>
  );
}

export default async function ActivityDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const activity = getActivity(slug);
  if (!activity) notFound();

  const d = activity.detail;
  const tags = (d?.tags ?? [activity.typeLabel, activity.audience]).map((label) => ({
    label,
    external: label === "External",
  }));

  const footer = (
    <div className={`action-bar${d ? "" : " action-bar--solo"}`}>
      {d && (
        <span className="action-bar__seats">
          <span className="action-bar__count">
            {d.seatsTaken} / {d.seatsTotal}
          </span>
          <span className="action-bar__label">seats taken</span>
        </span>
      )}
      <Link href={routes.register} className="btn btn--primary">
        Register now
      </Link>
    </div>
  );

  return (
    <Screen leading="back" backHref={routes.browse} gap={18} fab={false} footer={footer}>
      <div className="hero">
        <PhotoPlaceholder
          label={activity.title}
          background={activity.photo.background}
          icon={activity.photo.icon}
          height={210}
          radius={18}
        />
        <BookmarkButton />
      </div>

      <TagRow labels={tags} />

      <h1 className="detail-title">{activity.title}</h1>

      <div className="organizer">
        {d && <span className="organizer__avatar">{d.initials}</span>}
        <span className="organizer__text">
          <span className="organizer__unit">{d?.organizerUnit ?? activity.organizer}</span>
          {d && <span className="organizer__name">Organizer: {d.organizerName}</span>}
        </span>
      </div>

      <div className="card info-card">
        <InfoRow icon="calendar">{d?.dateLong ?? activity.dateLabel}</InfoRow>
        {d && <InfoRow icon="clock">{d.time}</InfoRow>}
        {d && <InfoRow icon="pin">{d.location}</InfoRow>}
        {d && (
          <InfoRow icon="clipboard" alert>
            <b>{d.registrationDeadline}</b> · {d.registrationNote}
          </InfoRow>
        )}
      </div>

      {d && (
        <>
          <section className="detail-section">
            <h2 className="section__title">About</h2>
            <p className="detail-text">{d.about}</p>
          </section>

          <section className="detail-section">
            <h2 className="section__title">Eligibility and requirements</h2>
            <ul className="detail-list">
              {d.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>

          <div className="card info-card">
            <span className="contact-row">
              <Icon name="link" size={20} strokeWidth={2} />
              <Link href={routes.register} className="contact-row__link">
                Registration link
              </Link>
              <span className="muted">· or register in the app</span>
            </span>
            <span className="contact-row">
              <Icon name="mail" size={20} strokeWidth={2} />
              {d.registrationEmail}
            </span>
          </div>
        </>
      )}

      <Link href={routes.askQuestion} className="btn">
        <Icon name="ask" size={20} strokeWidth={2} />
        Ask a question
      </Link>
    </Screen>
  );
}
