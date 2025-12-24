import { PlaceholderPage } from "./PlaceholderPage";
import { Droplet } from "lucide-react";

export default function Soil() {
  return (
    <PlaceholderPage
      title="Soil Information"
      description="Soil type analysis, pH levels, fertility assessment, and improvement techniques"
      icon={<Droplet className="w-12 h-12 text-sky-600" />}
    />
  );
}
