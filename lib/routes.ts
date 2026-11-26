/**
 * Central route table. Screens that are not built yet point at "#" so every
 * link in the UI is defined in one place; swap the value when a screen lands.
 */
const NOT_BUILT = "#";

export const routes = {
  // Built
  activitiesHome: "/activities",
  browse: "/activities/browse",
  activity: (slug: string) => `/activities/${slug}`,

  // Main-app tabs (outside this prototype's scope for now)
  home: NOT_BUILT,
  chat: NOT_BUILT,
  login: NOT_BUILT,
  usefulLinks: NOT_BUILT,
  menu: NOT_BUILT,

  // Planned screens from the design canvas
  notifications: NOT_BUILT, // S10
  filters: NOT_BUILT, // S3
  register: NOT_BUILT, // S5
  askQuestion: NOT_BUILT, // S7
  myApplications: NOT_BUILT, // S8
  suggestActivity: NOT_BUILT, // P1 / S9
  calendar: NOT_BUILT, // C1
  tripsAndTravel: NOT_BUILT, // T1
  achievements: NOT_BUILT, // M1
  allActivities: NOT_BUILT, // E1
  assistant: NOT_BUILT, // A1
} as const;
