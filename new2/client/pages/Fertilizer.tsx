import { PlaceholderPage } from "./PlaceholderPage";
import { Sprout } from "lucide-react";

export default function Fertilizer() {
  return (
    <PlaceholderPage
      title="Fertilizer Guide"
      description="NPK ratios, organic fertilizers, application methods, and nutrient management"
      icon={<Sprout className="w-12 h-12 text-growth-600" />}
    />
  );
}
