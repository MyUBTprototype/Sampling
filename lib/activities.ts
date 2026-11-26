import type { IconName } from "@/components/Icon";

/**
 * Sample content taken from the design canvas. Everything here is demo data;
 * values in [square brackets] are placeholders the design leaves open.
 */

export type Audience = "Internal" | "External";

export type FilterKey =
  | "hackathons"
  | "workshops"
  | "competitions"
  | "volunteering"
  | "events"
  | "jobs";

export interface ActivityDetail {
  tags: string[];
  initials: string;
  organizerUnit: string;
  organizerName: string;
  dateLong: string;
  time: string;
  location: string;
  registrationDeadline: string;
  registrationNote: string;
  about: string;
  requirements: string[];
  registrationEmail: string;
  seatsTaken: number;
  seatsTotal: number;
}

export interface Activity {
  slug: string;
  title: string;
  filter: FilterKey;
  typeLabel: string;
  audience: Audience;
  organizer: string;
  /** Browse-list date line, e.g. "8 Dec 2026 · 10:00 AM". */
  dateLabel: string;
  /** Home "Upcoming" badge. */
  badge?: { day: string; monthYear: string };
  /** Home "Upcoming" sub-line, e.g. "10:00 AM · Studio B, North Obhur". */
  timeAndPlace?: string;
  photo: { background: string; icon: IconName };
  detail?: ActivityDetail;
}

export const activities: Activity[] = [
  {
    slug: "design-thinking-workshop",
    title: "Design Thinking Workshop",
    filter: "workshops",
    typeLabel: "Workshop",
    audience: "Internal",
    organizer: "Architecture Department",
    dateLabel: "8 Dec 2026 · 10:00 AM",
    badge: { day: "08", monthYear: "Dec-2026" },
    timeAndPlace: "10:00 AM · Studio B, North Obhur",
    photo: { background: "#5A6A8A", icon: "workshop" },
  },
  {
    slug: "jeddah-coastal-clean-up",
    title: "Jeddah Coastal Clean-up",
    filter: "volunteering",
    typeLabel: "Volunteering",
    audience: "Internal",
    organizer: "Community Service Club",
    dateLabel: "15 Dec 2026 · 7:00 AM",
    badge: { day: "15", monthYear: "Dec-2026" },
    timeAndPlace: "7:00 AM · Obhur waterfront",
    photo: { background: "#1E7F96", icon: "heart" },
  },
  {
    slug: "smart-cities-hackathon",
    title: "Smart Cities Hackathon",
    filter: "hackathons",
    typeLabel: "Hackathon",
    audience: "External",
    organizer: "[External organizer]",
    dateLabel: "19–20 Dec 2026",
    photo: { background: "#3C4A7A", icon: "code" },
  },
  {
    slug: "library-student-assistant",
    title: "Library Student Assistant",
    filter: "jobs",
    typeLabel: "Part-time",
    audience: "Internal",
    organizer: "UBT Library",
    dateLabel: "Apply by 30 Dec 2026",
    photo: { background: "#2E6E7E", icon: "briefcase" },
  },
  {
    slug: "bim-fundamentals-workshop",
    title: "BIM Fundamentals Workshop",
    filter: "workshops",
    typeLabel: "Workshop",
    audience: "Internal",
    organizer: "Architecture Department",
    dateLabel: "12 Jan 2027 · 1:00 PM",
    photo: { background: "#4B3F7A", icon: "workshop" },
  },
  {
    slug: "ubt-engineering-day-2027",
    title: "UBT Engineering Day 2027",
    filter: "events",
    typeLabel: "Event",
    audience: "Internal",
    organizer: "College of Engineering",
    dateLabel: "10 Feb 2027 · 9:00 AM",
    badge: { day: "10", monthYear: "Feb-2027" },
    timeAndPlace: "9:00 AM · Main Hall",
    photo: { background: "#1B2768", icon: "building" },
    detail: {
      tags: ["University Event", "Internal"],
      initials: "CE",
      organizerUnit: "College of Engineering",
      organizerName: "[Doctor name]",
      dateLong: "Wednesday, 10 February 2027",
      time: "9:00 AM – 3:00 PM",
      location: "Main Hall, North Obhur Campus",
      registrationDeadline: "Registration closes 3 Feb 2027",
      registrationNote: "10 days left",
      about:
        "A day-long showcase of student projects from every engineering major, with exhibitions, short talks by industry guests and a team design challenge. Visitors from all colleges are welcome.",
      requirements: [
        "Open to all UBT students",
        "Exhibitors: teams of 2–4 with a supervising Doctor",
        "Bring your UBT student ID on the day",
      ],
      registrationEmail: "[Organizer email]",
      seatsTaken: 142,
      seatsTotal: 200,
    },
  },
];

export interface FeaturedOpportunity {
  slug: string;
  title: string;
  tags: { label: string; external?: boolean }[];
  meta: string;
  photo: { background: string; icon: IconName };
}

export const featured: FeaturedOpportunity[] = [
  {
    slug: "smart-cities-hackathon",
    title: "Smart Cities Hackathon",
    tags: [{ label: "Hackathon" }, { label: "External", external: true }],
    meta: "Teams of 3–5 · Apply by 18 Dec",
    photo: { background: "#3C4A7A", icon: "code" },
  },
  {
    slug: "library-student-assistant",
    title: "Library Student Assistant",
    tags: [{ label: "Part-time Job" }, { label: "Internal" }],
    meta: "10 h/week · Apply by 30 Dec",
    photo: { background: "#1E7F96", icon: "briefcase" },
  },
];

export const browseFilters: { key: FilterKey | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "hackathons", label: "Hackathons" },
  { key: "workshops", label: "Workshops" },
  { key: "competitions", label: "Competitions" },
  { key: "volunteering", label: "Volunteering" },
];

export function getActivity(slug: string): Activity | undefined {
  return activities.find((a) => a.slug === slug);
}
