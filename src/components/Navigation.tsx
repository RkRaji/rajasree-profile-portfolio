
import { Link, useLocation } from 'react-router-dom';
import { User, Award, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavigationProps {
  isAuthenticated: boolean;
  onLogout: () => void;
}

const Navigation = ({ isAuthenticated, onLogout }: NavigationProps) => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
            Portfolio
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Home
            </Link>
            
            {isAuthenticated && (
              <>
                <Link 
                  to="/nominations/innovation" 
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/nominations/innovation') ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  Innovation Award
                </Link>
                
                <Link 
                  to="/nominations/leadership" 
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/nominations/leadership') ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  Leadership Award
                </Link>
                
                <Button onClick={onLogout} variant="outline" size="sm">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            )}
            
            {!isAuthenticated && location.pathname !== '/login' && (
              <Link to="/login">
                <Button variant="outline" size="sm">
                  <User className="w-4 h-4 mr-2" />
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
