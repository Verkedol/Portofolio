import { IndustryMorphApp } from "@/components/IndustryMorphApp";
import { INDUSTRY_DEMOS } from "@/data/industryDemos";

export default function PetFoodDemoPage() {
  return <IndustryMorphApp config={INDUSTRY_DEMOS["pet-food"]} />;
}
