import { IndustryMorphApp } from "@/components/IndustryMorphApp";
import { INDUSTRY_DEMOS } from "@/data/industryDemos";

export default function ElectronicsStoreDemoPage() {
  return <IndustryMorphApp config={INDUSTRY_DEMOS["electronics-store"]} />;
}
