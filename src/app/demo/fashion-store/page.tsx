import { IndustryMorphApp } from "@/components/IndustryMorphApp";
import { INDUSTRY_DEMOS } from "@/data/industryDemos";

export default function FashionStoreDemoPage() {
  return <IndustryMorphApp config={INDUSTRY_DEMOS["fashion-store"]} />;
}
