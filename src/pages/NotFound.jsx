import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-[calc(100vh-180px)] flex flex-col items-center justify-center px-5 text-center"
    >
      <span className="font-heading text-7xl sm:text-8xl font-bold text-border mb-3">404</span>
      <h1 className="font-heading text-xl sm:text-2xl font-bold text-navy mb-2">Page not found</h1>
      <p className="font-body text-sm text-text-muted mb-6 max-w-sm">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Link to="/" className="flex items-center gap-2 px-5 py-2.5 bg-navy text-white rounded-xl font-body font-semibold text-sm hover:bg-navy-hover transition-colors min-h-[44px]">
        <Home size={16} /> Back to Home
      </Link>
    </motion.div>
  );
}
