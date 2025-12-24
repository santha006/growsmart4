import { PlaceholderPage } from "./PlaceholderPage";
import { BookOpen } from "lucide-react";

export default function Techniques() {
  return (
    <PlaceholderPage
      title="Farming Techniques"
      description="Modern and organic farming methods, step-by-step guides, and best practices"
      icon={<BookOpen className="w-12 h-12 text-earth-600" />}
    />
  );
}
