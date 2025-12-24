import { ReactNode, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Leaf, Droplet, Sprout, BookOpen, Settings, Home } from "lucide-react";
import { Language, languageMap } from "@/utils/voice";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const [currentLanguage, setCurrentLanguage] = useState<Language>("en");
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  // Load saved language preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem("farmerAppLanguage") as Language;
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setCurrentLanguage(lang);
    localStorage.setItem("farmerAppLanguage", lang);
    setShowLanguageMenu(false);
  };

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: "/", icon: Home, label: "Home", ariaLabel: "Home Feed" },
    { path: "/crops", icon: Leaf, label: "Crops", ariaLabel: "Crop Information" },
    { path: "/soil", icon: Droplet, label: "Soil", ariaLabel: "Soil Information" },
    { path: "/fertilizer", icon: Sprout, label: "Fertilizer", ariaLabel: "Fertilizer Guide" },
    { path: "/techniques", icon: BookOpen, label: "Techniques", ariaLabel: "Farming Techniques" },
  ];

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          {/* Logo and Title */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl bg-gradient-to-br from-growth-500 to-growth-600 group-hover:shadow-lg transition-all">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-foreground hidden sm:block">
              GrowSmart AI
            </h1>
          </Link>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-white/50 hover:bg-white transition-colors text-sm font-medium"
              aria-label="Select language"
            >
              <span>{languageMap[currentLanguage].flag}</span>
              <span className="hidden sm:inline text-xs">
                {languageMap[currentLanguage].name}
              </span>
            </button>

            {/* Language Dropdown */}
            {showLanguageMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-10">
                {(Object.keys(languageMap) as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => handleLanguageChange(lang)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 text-left text-sm transition-colors first:rounded-t-lg last:rounded-b-lg",
                      currentLanguage === lang
                        ? "bg-growth-100 text-growth-700 font-semibold"
                        : "hover:bg-muted text-foreground"
                    )}
                  >
                    <span className="text-lg">{languageMap[lang].flag}</span>
                    <span>{languageMap[lang].name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="sm:hidden border-t border-border flex items-center gap-1 px-2 py-2 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors flex-shrink-0",
                  isActive(item.path)
                    ? "text-growth-600 bg-growth-100"
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-label={item.ariaLabel}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Desktop Sidebar Navigation */}
        <div className="flex h-full">
          <nav className="hidden sm:flex flex-col w-20 border-r border-border bg-card/50 backdrop-blur gap-2 p-3 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex flex-col items-center gap-1 px-3 py-3 rounded-xl text-xs font-medium transition-all",
                    isActive(item.path)
                      ? "text-growth-600 bg-growth-100 shadow-md"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                  aria-label={item.ariaLabel}
                  title={item.label}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-center">{item.label}</span>
                </Link>
              );
            })}

            <div className="flex-1" />

            {/* Settings (bottom) */}
            <Link
              to="/settings"
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-3 rounded-xl text-xs font-medium transition-all",
                isActive("/settings")
                  ? "text-growth-600 bg-growth-100 shadow-md"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
              aria-label="Settings"
              title="Settings"
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </Link>
          </nav>

          {/* Page Content */}
          <div className="flex-1 overflow-y-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
