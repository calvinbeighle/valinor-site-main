import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b border-primary/40 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate('/')}>
            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center shadow-md">
               <Activity className="h-4 w-4 text-blue-400 pulse-animation" />
            </div>
            <span className="text-xl font-bold gradient-text">Valinor</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-readable hover:text-accent transition-colors font-semibold hover:scale-105 transform transition-transform">
              Home
            </a>
            <a href="/prompt" className="text-readable hover:text-accent transition-colors font-semibold hover:scale-105 transform transition-transform">
              V-Pulse
            </a>
            <a href="/prompt" className="text-readable hover:text-accent transition-colors font-semibold hover:scale-105 transform transition-transform">
              Try it out
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <Button variant="outline"
              className="hidden sm:inline-flex border-primary hover:bg-primary/70 text-primary font-semibold hover:scale-105 transform transition-all"
              onClick={() => navigate('/contact')}>
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;