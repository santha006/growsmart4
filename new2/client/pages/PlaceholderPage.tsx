import { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon?: ReactNode;
  iconEmoji?: string;
}

export const PlaceholderPage = ({
  title,
  description,
  icon,
  iconEmoji,
}: PlaceholderPageProps) => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-md text-center">
        {/* Icon */}
        {iconEmoji && <div className="text-6xl mb-6">{iconEmoji}</div>}
        {icon && <div className="mb-6 flex justify-center">{icon}</div>}

        {/* Title and Description */}
        <h1 className="text-3xl font-bold text-foreground mb-3">{title}</h1>
        <p className="text-muted-foreground mb-8 text-sm">{description}</p>

        {/* Placeholder Message */}
        <div className="bg-muted rounded-lg p-6 mb-8 text-left">
          <p className="text-sm text-muted-foreground mb-4">
            This page is ready to be customized! 
          </p>
          <p className="text-xs text-muted-foreground mb-4">
            You can now continue prompting the AI assistant to:
          </p>
          <ul className="text-xs text-muted-foreground space-y-2 mb-4">
            <li>• Design and layout this page with specific components</li>
            <li>• Add content and functionality</li>
            <li>• Integrate voice narration and multimedia</li>
            <li>• Connect to APIs and data sources</li>
          </ul>
          <p className="text-xs font-medium text-growth-600">
            Tell the AI what you'd like this page to include!
          </p>
        </div>

        {/* Navigation */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-growth-500 text-white hover:bg-growth-600 transition-colors font-medium text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
};
