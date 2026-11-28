import { getSubcategories } from "@/lib/data/subcategories";
import { getRecommendedForHome } from "@/lib/data/settings";
import DashboardHome from "./DashboardHome";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "DeadKind — DK-2050",
};

const DEFAULT_THEME = "rebel";

export default async function Page() {
  const [subcategories, recommended] = await Promise.all([
    getSubcategories(),
    getRecommendedForHome().catch(() => ({ title: "", products: [] })),
  ]);
  return <DashboardHome subcategories={subcategories} initialTheme={DEFAULT_THEME} recommended={recommended} />;
}
