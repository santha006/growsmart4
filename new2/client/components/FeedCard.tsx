import { useState } from "react";
import { Volume2, MoreHorizontal } from "lucide-react";
import { speak, Language } from "@/utils/voice";
import { cn } from "@/lib/utils";

export interface FeedCardData {
  id: string;
  type: "crop" | "technique" | "tip" | "soil" | "fertilizer";
  title: string;
  description: string;
  image: string;
  narration: string;
  category?: string;
  tags?: string[];
  icon?: React.ReactNode;
}

interface FeedCardProps {
  data: FeedCardData;
  language?: Language;
  autoNarrate?: boolean;
  onCardClick?: () => void;
}

export const FeedCard = ({
  data,
  language = "en",
  autoNarrate = false,
  onCardClick,
}: FeedCardProps) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleSpeak = async () => {
    try {
      setIsSpeaking(true);
      await speak(data.narration, language);
    } catch (error) {
      console.error("Error speaking:", error);
    } finally {
      setIsSpeaking(false);
    }
  };

  const typeColors = {
    crop: "from-growth-500 to-growth-600",
    technique: "from-earth-500 to-earth-600",
    tip: "from-harvest-500 to-harvest-600",
    soil: "from-sky-500 to-sky-600",
    fertilizer: "from-accent-500 to-accent-600",
  };

  const typeEmojis = {
    crop: "🌾",
    technique: "🛠️",
    tip: "💡",
    soil: "🌍",
    fertilizer: "🥗",
  };

  return (
    <div
      className="feed-card cursor-pointer group"
      onClick={onCardClick}
      role="article"
      aria-label={`${data.type}: ${data.title}`}
    >
      {/* Image Container */}
      <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-gradient-to-br from-muted to-muted-foreground">
        {!imageError ? (
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <span className="text-6xl mb-4 block">{typeEmojis[data.type]}</span>
              <p className="text-muted-foreground font-medium">{data.title}</p>
            </div>
          </div>
        )}

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Type Badge */}
        <div
          className={cn(
            "absolute top-4 right-4 px-3 py-2 rounded-full bg-gradient-to-r text-white text-xs font-bold flex items-center gap-1",
            typeColors[data.type]
          )}
        >
          <span>{typeEmojis[data.type]}</span>
          <span className="capitalize">{data.type}</span>
        </div>

        {/* Voice Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleSpeak();
          }}
          disabled={isSpeaking}
          className={cn(
            "absolute bottom-4 right-4 p-3 rounded-full transition-all duration-300",
            "bg-growth-500 hover:bg-growth-600 text-white shadow-lg hover:shadow-xl",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            isSpeaking && "animate-pulse-glow ring-2 ring-growth-300"
          )}
          aria-label="Listen to narration"
        >
          <Volume2 className="w-5 h-5" />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-4 sm:p-5 bg-card">
        {/* Category Badge */}
        {data.category && (
          <div className="inline-flex items-center px-2 py-1 rounded-full bg-muted text-muted-foreground text-xs font-semibold mb-2">
            {data.category}
          </div>
        )}

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 line-clamp-2">
          {data.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {data.description}
        </p>

        {/* Tags */}
        {data.tags && data.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {data.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-block px-2 py-1 rounded-full bg-harvest-100 text-harvest-700 text-xs font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer Action */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Tap to learn more</span>
          </div>
          <MoreHorizontal className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </div>
  );
};
