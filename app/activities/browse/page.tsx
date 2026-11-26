import { Screen } from "@/components/Screen";
import { routes } from "@/lib/routes";
import { BrowseView } from "./BrowseView";

export const metadata = { title: "Browse activities · UBT Activities" };

export default function BrowsePage() {
  return (
    <Screen leading="back" backHref={routes.activitiesHome} gap={16}>
      <BrowseView />
    </Screen>
  );
}
