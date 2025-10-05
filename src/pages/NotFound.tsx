import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F1F5F9] to-white">
      <div className="text-center px-4">
        <h1 className="mb-4 text-6xl font-bold bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-transparent">404</h1>
        <p className="mb-8 text-2xl text-[#334155] font-semibold">Oops! Page not found</p>
        <p className="mb-8 text-gray-600">The page you're looking for doesn't exist or has been moved.</p>
        <a 
          href="/" 
          className="inline-block px-8 py-3 bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white rounded-full hover:shadow-lg transition-all duration-300 font-medium"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
