import { Link } from 'react-router-dom';
import { HeartPulse } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-12">
          
          {/* Brand */}
          <div className="max-w-xs">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center">
                <HeartPulse size={16} className="text-text-primary" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">DocTrue</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Find India&apos;s best doctors — proven by real patient outcomes, not just degrees or superficial star ratings.
            </p>
            <p className="text-slate-500 text-xs">Based in India, for India.</p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-8 sm:gap-16">
            <div>
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider mb-4">Platform</h3>
              <ul className="space-y-3">
                <li><Link to="/doctors" className="text-slate-400 text-sm hover:text-white transition-colors">Find Doctors</Link></li>
                <li><Link to="/for-doctors" className="text-slate-400 text-sm hover:text-white transition-colors">For Doctors</Link></li>
                <li><Link to="/about" className="text-slate-400 text-sm hover:text-white transition-colors">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider mb-4">Legal</h3>
              <ul className="space-y-3">
                <li className="text-slate-400 text-xs leading-relaxed">DocTrue does not provide medical advice.</li>
                <li className="text-slate-400 text-xs leading-relaxed">Reviews reflect individual patient experiences.</li>
                <li className="text-slate-400 text-xs leading-relaxed">Always consult a qualified doctor.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} DocTrue. All rights reserved.
          </p>
          <p className="text-slate-500 text-xs font-medium">
            Not a medical advice platform
          </p>
        </div>
      </div>
    </footer>
  );
}
