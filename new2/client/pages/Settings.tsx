import { PlaceholderPage } from "./PlaceholderPage";
import { Settings as SettingsIcon } from "lucide-react";

export default function Settings() {
  return (
    <PlaceholderPage
      title="Settings"
      description="Preferences, language selection, notifications, and profile management"
      icon={<SettingsIcon className="w-12 h-12 text-muted-foreground" />}
    />
  );
}
