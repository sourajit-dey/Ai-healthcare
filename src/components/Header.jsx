import { Link, useLocation } from 'react-router-dom';
import { Menu, HeartPulse, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0" onClick={() => setMobileMenuOpen(false)}>
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <HeartPulse size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-xl tracking-tight text-text-primary">DocTrue</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/doctors" className={`text-sm font-medium transition-colors ${isActive('/doctors') ? 'text-primary' : 'text-text-secondary hover:text-primary'}`}>Find Doctors</Link>
          <Link to="/for-doctors" className={`text-sm font-medium transition-colors ${isActive('/for-doctors') ? 'text-primary' : 'text-text-secondary hover:text-primary'}`}>For Doctors</Link>
          <Link to="/ai-match" className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold transition-all ${isActive('/ai-match') ? 'bg-primary text-white shadow-sm' : 'bg-primary-light/50 text-primary hover:bg-primary hover:text-white'}`}>
            <Sparkles size={16} /> AI Matchmaker
          </Link>
          <Link to="/about" className={`text-sm font-medium transition-colors ${isActive('/about') ? 'text-primary' : 'text-text-secondary hover:text-primary'}`}>About DocTrue</Link>
        </nav>
        
      </div>
    </header>
  );
}
