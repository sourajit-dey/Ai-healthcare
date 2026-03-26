import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Sparkles, User, Info } from 'lucide-react';

export default function BottomNav() {
  const location = useLocation();
  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50 px-2 pb-safe pt-2 flex items-center justify-around">
      
      <Link 
        to="/" 
        className={`flex flex-col items-center justify-center w-full py-1 gap-1 ${isActive('/') ? 'text-primary' : 'text-text-muted hover:text-text-primary'}`}
      >
        <div className={`p-1 rounded-full ${isActive('/') ? 'bg-primary-light/50' : ''}`}>
          <Home size={20} strokeWidth={isActive('/') ? 2.5 : 2} />
        </div>
        <span className={`text-[10px] font-medium ${isActive('/') ? 'font-bold' : ''}`}>Home</span>
      </Link>

      <Link 
        to="/doctors" 
        className={`flex flex-col items-center justify-center w-full py-1 gap-1 ${isActive('/doctors') || isActive('/doctor') ? 'text-primary' : 'text-text-muted hover:text-text-primary'}`}
      >
        <div className={`p-1 rounded-full ${isActive('/doctors') || isActive('/doctor') ? 'bg-primary-light/50' : ''}`}>
          <Search size={20} strokeWidth={isActive('/doctors') || isActive('/doctor') ? 2.5 : 2} />
        </div>
        <span className={`text-[10px] font-medium ${isActive('/doctors') || isActive('/doctor') ? 'font-bold' : ''}`}>Doctors</span>
      </Link>

      <Link 
        to="/ai-match" 
        className={`flex flex-col items-center justify-center w-full py-1 gap-1 ${isActive('/ai-match') ? 'text-primary' : 'text-text-muted hover:text-text-primary'}`}
      >
        <div className={`p-1 rounded-full ${isActive('/ai-match') ? 'bg-primary text-white shadow-sm' : ''}`}>
          <Sparkles size={20} strokeWidth={isActive('/ai-match') ? 2.5 : 2} className={isActive('/ai-match') ? 'animate-pulse' : ''} />
        </div>
        <span className={`text-[10px] font-medium ${isActive('/ai-match') ? 'font-bold' : ''}`}>AI Match</span>
      </Link>

      <Link 
        to="/about" 
        className={`flex flex-col items-center justify-center w-full py-1 gap-1 ${isActive('/about') ? 'text-primary' : 'text-text-muted hover:text-text-primary'}`}
      >
        <div className={`p-1 rounded-full ${isActive('/about') ? 'bg-primary-light/50' : ''}`}>
          <Info size={20} strokeWidth={isActive('/about') ? 2.5 : 2} />
        </div>
        <span className={`text-[10px] font-medium ${isActive('/about') ? 'font-bold' : ''}`}>About</span>
      </Link>

    </div>
  );
}
