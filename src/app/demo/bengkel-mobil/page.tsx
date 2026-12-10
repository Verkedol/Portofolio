import { IndustryMorphApp } from "@/components/IndustryMorphApp";
import { INDUSTRY_DEMOS } from "@/data/industryDemos";

export default function BengkelMobilDemoPage() {
  return <IndustryMorphApp config={INDUSTRY_DEMOS["bengkel-mobil"]} />;
}
