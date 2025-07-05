
import { useState, useEffect } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import ProtectedRoute from "./components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import InnovationAward from "./pages/InnovationAward";
import LeadershipAward from "./pages/LeadershipAward";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for saved authentication state
  useEffect(() => {
    const savedAuth = localStorage.getItem('portfolio-auth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (username: string, password: string): boolean => {
    // Demo credentials for judges
    if (username === 'judge' && password === 'awards2024') {
      setIsAuthenticated(true);
      localStorage.setItem('portfolio-auth', 'true');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('portfolio-auth');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen bg-white">
            <Navigation isAuthenticated={isAuthenticated} onLogout={handleLogout} />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route 
                path="/login" 
                element={<Login isAuthenticated={isAuthenticated} onLogin={handleLogin} />} 
              />
              <Route 
                path="/nominations/innovation" 
                element={
                  <ProtectedRoute isAuthenticated={isAuthenticated}>
                    <InnovationAward />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/nominations/leadership" 
                element={
                  <ProtectedRoute isAuthenticated={isAuthenticated}>
                    <LeadershipAward />
                  </ProtectedRoute>
                } 
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
