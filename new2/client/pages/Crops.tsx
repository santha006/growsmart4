import { PlaceholderPage } from "./PlaceholderPage";
import { Leaf } from "lucide-react";

export default function Crops() {
  return (
    <PlaceholderPage
      title="Crop Information"
      description="Detailed guides for different crops, growth stages, and best practices"
      icon={<Leaf className="w-12 h-12 text-growth-600" />}
    />
  );
}
