import { IndustryMorphApp } from "@/components/IndustryMorphApp";
import { INDUSTRY_DEMOS } from "@/data/industryDemos";

export default function BengkelMotorDemoPage() {
  return <IndustryMorphApp config={INDUSTRY_DEMOS["bengkel-motor"]} />;
}
