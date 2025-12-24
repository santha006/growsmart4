import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-md text-center">
        <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-6 opacity-80" />

        <h1 className="text-4xl font-bold text-foreground mb-2">404</h1>
        <p className="text-xl text-muted-foreground mb-4">Page not found</p>

        <p className="text-muted-foreground mb-8 text-sm">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="bg-muted rounded-lg p-6 mb-8">
          <p className="text-xs text-muted-foreground mb-2">Attempted path:</p>
          <p className="text-sm font-mono text-foreground break-all">{location.pathname}</p>
        </div>

        <Link
          to="/"
          className="inline-block px-6 py-3 bg-growth-500 text-white font-bold rounded-lg hover:bg-growth-600 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
