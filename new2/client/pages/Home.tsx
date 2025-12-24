import { useState, useEffect } from "react";
import { VoiceAssistant } from "@/components/VoiceAssistant";
import { FeedCard, FeedCardData } from "@/components/FeedCard";
import { Language } from "@/utils/voice";
import { Loader2 } from "lucide-react";

// Mock feed data - in a real app this would come from an API
const mockFeedData: FeedCardData[] = [
  {
    id: "1",
    type: "crop",
    title: "Tomato Cultivation Guide",
    description:
      "Learn the best practices for growing healthy tomatoes in your region. Including soil preparation, watering schedules, and pest management.",
    image:
      "https://images.unsplash.com/photo-1592841494869-46803ee93e57?w=500&h=600&fit=crop",
    narration:
      "Welcome to tomato cultivation. Tomatoes require well-drained soil with pH between 6 and 6.8. Plant them in full sunlight for at least 6-8 hours daily. Water deeply and consistently, especially during fruiting. Watch for common pests and use organic pest management.",
    category: "Vegetables",
    tags: ["tomato", "summer-crop", "daily-care"],
  },
  {
    id: "2",
    type: "soil",
    title: "Soil Health Assessment",
    description:
      "Understand your soil composition and how to improve soil fertility for better crop yields.",
    image:
      "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=500&h=600&fit=crop",
    narration:
      "Healthy soil is the foundation of successful farming. Good soil should have a balanced mixture of sand, silt, and clay. It should be rich in organic matter and contain beneficial microorganisms. You can improve soil health by adding compost and practicing crop rotation.",
    category: "Soil Management",
    tags: ["soil-health", "organic-matter", "fertility"],
  },
  {
    id: "3",
    type: "fertilizer",
    title: "NPK Fertilizer Guide",
    description:
      "Understand nitrogen, phosphorus, and potassium ratios for optimal plant growth.",
    image:
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=600&fit=crop",
    narration:
      "Nitrogen promotes leaf growth, phosphorus strengthens roots and fruits, and potassium improves overall plant health. The NPK ratio you need depends on your crop stage. During growth phase, use higher nitrogen. During flowering and fruiting, increase phosphorus and potassium.",
    category: "Fertilizers",
    tags: ["npk-ratio", "plant-nutrition", "fertilizer"],
  },
  {
    id: "4",
    type: "technique",
    title: "Drip Irrigation Method",
    description:
      "Master water-efficient drip irrigation technique to reduce water usage by up to 50%.",
    image:
      "https://images.unsplash.com/photo-1500595046891-ffc1f0b13a08?w=500&h=600&fit=crop",
    narration:
      "Drip irrigation delivers water directly to plant roots, minimizing waste. It reduces water usage by 50% compared to traditional irrigation. Set up drip lines along rows, and use a timer for consistent watering. This method also reduces disease spread and keeps foliage dry.",
    category: "Water Management",
    tags: ["irrigation", "water-saving", "efficiency"],
  },
  {
    id: "5",
    type: "crop",
    title: "Rice Farming Best Practices",
    description:
      "Complete guide to rice cultivation from seed to harvest with modern techniques.",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=500&h=600&fit=crop",
    narration:
      "Rice farming requires waterlogged fields and a warm climate. Prepare fields 2-3 weeks before planting. Maintain water depth of 5-8 centimeters. Use quality seeds and practice proper spacing. Rice typically takes 120-150 days from planting to harvest.",
    category: "Cereals",
    tags: ["rice", "staple-crop", "water-management"],
  },
  {
    id: "6",
    type: "tip",
    title: "Pest Management Tips",
    description:
      "Natural and organic methods to protect your crops from common pests.",
    image:
      "https://images.unsplash.com/photo-1558368426-19db8baeb6a5?w=500&h=600&fit=crop",
    narration:
      "Prevent pests using organic methods. Plant companion crops that repel pests naturally. Use neem oil spray for insect control. Remove affected leaves immediately. Encourage beneficial insects like ladybugs. Regular field inspection helps catch infestations early.",
    category: "Pest Control",
    tags: ["organic", "pest-management", "natural-methods"],
  },
  {
    id: "7",
    type: "crop",
    title: "Maize Growing Secrets",
    description:
      "Unlock the secrets to growing high-yield maize crops with modern techniques.",
    image:
      "https://images.unsplash.com/photo-1585761214915-b1e6c0b46fbf?w=500&h=600&fit=crop",
    narration:
      "Maize thrives in warm soil with good drainage. Plant after last frost and ensure soil temperature is above 10 degrees. Space plants 20-25 centimeters apart. Water regularly, especially during flowering. Maize matures in 70-100 days depending on variety.",
    category: "Cereals",
    tags: ["maize", "corn", "cereal-crop"],
  },
  {
    id: "8",
    type: "soil",
    title: "Composting Guide",
    description:
      "Learn to make nutrient-rich compost from farm and kitchen waste.",
    image:
      "https://images.unsplash.com/photo-1599599810694-b5ac4dd35f2b?w=500&h=600&fit=crop",
    narration:
      "Composting transforms organic waste into valuable fertilizer. Layer green materials like crop residue with brown materials like dried leaves. Keep the pile moist and turn it weekly for faster decomposition. In 2-3 months, you'll have dark, rich compost ready for your fields.",
    category: "Organic Farming",
    tags: ["composting", "waste-management", "organic"],
  },
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [isLoading, setIsLoading] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<Language>("en");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("farmerAppLanguage") as Language;
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
      setLanguage(savedLanguage);
    }
  }, []);

  const handleTranscript = (text: string) => {
    console.log("Recognized:", text);
    // In a real app, this would process the voice command
  };

  const handleCardClick = () => {
    // In a real app, this would navigate to detailed view
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 500);
  };

  return (
    <div className="w-full">
      {/* Hero Section with Voice Assistant */}
      <section className="relative bg-gradient-to-br from-growth-50 via-background to-harvest-50 py-8 sm:py-12 px-4 sm:px-6 border-b border-border">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Welcome to GrowSmart AI
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Your AI-powered agricultural advisor. Tap the mic to get started!
          </p>
        </div>

          {/* Voice Assistant Widget */}
          <div className="flex justify-center py-6">
            <VoiceAssistant
              language={currentLanguage}
              onTranscript={handleTranscript}
              size="lg"
              showWaveform={true}
            />
          </div>

          <p className="text-xs text-muted-foreground">
            Available in 6 languages • Voice-guided • Optimized for farmers
          </p>
        </div>
      </section>

      {/* Feed Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Section Title */}
        <div className="mb-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Today's Tips & Guidance
          </h3>
          <p className="text-muted-foreground text-sm">
            Curated content to help you farm better. Tap any card to learn more.
          </p>
        </div>

        {/* Feed Grid */}
        {isLoading && (
          <div className="flex justify-center items-center py-16">
            <Loader2 className="w-8 h-8 text-growth-600 animate-spin" />
          </div>
        )}

        {!isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {mockFeedData.map((item) => (
              <div key={item.id} className="animate-slide-up">
                <FeedCard
                  data={item}
                  language={currentLanguage}
                  autoNarrate={false}
                  onCardClick={handleCardClick}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Call to Action Section */}
      <section className="bg-gradient-to-r from-growth-500 to-growth-600 text-white py-12 sm:py-16 px-4 sm:px-6 mt-8">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">
            Need Personalized Advice?
          </h3>
          <p className="text-white/90 mb-6 text-sm sm:text-base">
            Use the voice assistant to ask specific questions about your crops, soil,
            fertilizers, and farming techniques.
          </p>
          <button className="px-6 py-3 bg-white text-growth-600 font-bold rounded-lg hover:bg-white/90 transition-colors">
            Start Voice Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
