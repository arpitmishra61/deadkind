import { getSubcategories } from "@/lib/data/subcategories";
import DashboardHome from "./DashboardHome";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "DeadKind — DK-2050",
};

const DEFAULT_THEME = "rebel";

export default async function Page() {
  const subcategories = await getSubcategories();
  return <DashboardHome subcategories={subcategories} initialTheme={DEFAULT_THEME} />;
}
