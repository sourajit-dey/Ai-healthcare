import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Activity, Stethoscope, Heart, Eye, Baby, Brain, Star } from 'lucide-react';
import { CITIES } from '../data/constants';

const SPECS = [
  { name: 'General Physician', icon: Stethoscope },
  { name: 'Cardiologist', icon: Heart },
  { name: 'Dermatologist', icon: Activity },
  { name: 'Pediatrician', icon: Baby },
  { name: 'Neurologist', icon: Brain },
  { name: 'Ophthalmologist', icon: Eye }
];

export default function Home() {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set('q', search);
    if (city) params.set('city', city);
    navigate(`/doctors?${params.toString()}`);
  };

  return (
    <div className="bg-bg min-h-screen pb-20">
      
      {/* Search Hero Section */}
      <section className="bg-primary text-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4 tracking-tight leading-tight">
            Find doctors proven by <br className="hidden sm:block" /> real patient outcomes.
          </h1>
          <p className="text-primary-light text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Stop guessing. Book appointments with India&apos;s best doctors backed by verified outcome data, not generic star ratings.
          </p>
          
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto bg-white rounded-xl p-2 sm:p-3 shadow-lg flex flex-col sm:flex-row gap-2 sm:gap-0 mt-8 text-left">
            
            {/* Search Input */}
            <div className="flex-1 flex items-center gap-3 px-3 sm:px-4 py-3 sm:py-2 border-b sm:border-b-0 sm:border-r border-border min-w-0">
              <Search size={20} className="text-text-muted flex-shrink-0" />
              <input 
                type="text" 
                placeholder="Search symptom, condition, doctor..." 
                className="w-full text-text-primary text-base focus:outline-none bg-transparent"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            {/* City Select */}
            <div className="sm:w-48 flex items-center gap-3 px-3 sm:px-4 py-3 sm:py-2 border-b sm:border-b-0 sm:border-r border-border min-w-0">
              <MapPin size={20} className="text-text-muted flex-shrink-0" />
              <select 
                className="w-full text-text-primary text-base bg-transparent focus:outline-none appearance-none cursor-pointer"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option value="">All India</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            
            {/* Submit */}
            <button type="submit" className="w-full sm:w-auto px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors flex-shrink-0">
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-6 text-sm text-primary-light/80 font-medium">
            <span className="flex items-center gap-1.5"><Star size={14} className="text-warning-light" /> NMC Verified Only</span>
            <span className="flex items-center gap-1.5"><Search size={14} /> Outcome-based Filters</span>
            <span className="flex items-center gap-1.5"><MapPin size={14} /> Pan-India</span>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <div className="bg-primary-dark text-white py-4 border-b border-primary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap justify-between items-center text-sm font-medium">
          <div className="text-center w-full sm:w-auto p-2">
            <span className="text-2xl font-bold block sm:inline mr-2">380+</span> Verified Reviews
          </div>
          <div className="text-center w-full sm:w-auto p-2 border-t sm:border-t-0 sm:border-l border-primary/50 sm:pl-6">
            <span className="text-2xl font-bold block sm:inline mr-2">50+</span> Top Doctors
          </div>
          <div className="text-center w-full sm:w-auto p-2 border-t sm:border-t-0 sm:border-l border-primary/50 sm:pl-6">
            <span className="text-2xl font-bold block sm:inline mr-2">18</span> Cities Covered
          </div>
        </div>
      </div>

      {/* Specialisations Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">Browse by Specialisation</h2>
          <p className="text-text-secondary">Find doctors across India based on your specific health needs.</p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
          {SPECS.map((spec) => (
            <button 
              key={spec.name}
              onClick={() => navigate(`/doctors?q=${spec.name}`)}
              className="card-base card-hover flex flex-col items-center justify-center p-6 text-center group"
            >
              <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center mb-3 group-hover:bg-primary transition-colors">
                <spec.icon size={24} className="text-primary group-hover:text-white transition-colors" />
              </div>
              <span className="text-sm font-medium text-text-primary break-words px-1">{spec.name}</span>
            </button>
          ))}
        </div>
      </section>

    </div>
  );
}
