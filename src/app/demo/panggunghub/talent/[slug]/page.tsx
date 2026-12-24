import { TalentProfilePageView } from "@/components/TalentProfilePageView";
import { INITIAL_TALENTS } from "@/data/bandungMockData";

export function generateStaticParams() {
  return INITIAL_TALENTS.map((t) => ({ slug: t.slug }));
}

export default async function PanggungHubTalentProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <TalentProfilePageView
      slug={slug}
      exploreHref="/demo/panggunghub"
      dashboardHref="/demo/panggunghub/dashboard"
      talentBasePath="/demo/panggunghub/talent"
      hqBackHref="/#work"
    />
  );
}
