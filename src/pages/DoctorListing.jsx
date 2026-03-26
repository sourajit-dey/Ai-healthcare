import { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Activity, MapPin, Calendar, Star, ShieldCheck, ChevronRight } from 'lucide-react';
import { doctors as DOCTORS } from '../data/doctors';
import { CITIES } from '../data/constants';

const SPECS = [...new Set(DOCTORS.map(d => d.specialisation))].sort();

export default function DoctorListing() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  
  const query = params.get('q') || '';
  const city = params.get('city') || '';
  
  const [selectedCity, setSelectedCity] = useState(city);
  const [selectedSpecs, setSelectedSpecs] = useState(query ? [query] : []);
  const [minSatisfaction, setMinSatisfaction] = useState(0);

  const filteredDoctors = useMemo(() => {
    let result = DOCTORS;
    if (selectedCity) result = result.filter(d => d.city === selectedCity);
    if (selectedSpecs.length > 0) {
      result = result.filter(d => 
        selectedSpecs.includes(d.specialisation) || 
        selectedSpecs.some(s => d.conditions.join(' ').toLowerCase().includes(s.toLowerCase()))
      );
    }
    if (minSatisfaction > 0) result = result.filter(d => d.satisfaction_rate >= minSatisfaction);
    return result.sort((a, b) => b.satisfaction_rate - a.satisfaction_rate);
  }, [selectedCity, selectedSpecs, minSatisfaction]);

  const toggleSpec = (spec) => {
    setSelectedSpecs(prev => prev.includes(spec) ? prev.filter(s => s !== spec) : [...prev, spec]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      
      {/* Page Header */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-border pb-4 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Find Doctors</h1>
          <p className="text-text-secondary text-sm mt-1">{filteredDoctors.length} doctors found across India</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 lg:gap-8 items-start">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0 bg-white border border-border rounded-xl p-5 shadow-sm space-y-6 self-start top-20 md:sticky">
          <div className="border-b border-border pb-4">
            <h3 className="font-bold text-text-primary text-sm uppercase tracking-wide mb-3">City</h3>
            <select 
              value={selectedCity} 
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full text-sm border border-border rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-primary bg-bg-alt text-text-primary"
            >
              <option value="">All India</option>
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="border-b border-border pb-4">
            <h3 className="font-bold text-text-primary text-sm uppercase tracking-wide mb-3">Specialisation</h3>
            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-2">
              {SPECS.map(spec => (
                <label key={spec} className="flex items-center gap-2.5 cursor-pointer group">
                  <input type="checkbox" checked={selectedSpecs.includes(spec)} onChange={() => toggleSpec(spec)}
                    className="w-4 h-4 rounded text-primary focus:ring-primary border-border cursor-pointer accent-primary" 
                  />
                  <span className={`text-sm group-hover:text-primary transition-colors ${selectedSpecs.includes(spec) ? 'text-text-primary font-medium' : 'text-text-secondary'}`}>
                    {spec}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-text-primary text-sm uppercase tracking-wide mb-3">Min. Satisfaction</h3>
            <div className="flex flex-wrap gap-2">
              {[{l: 'All', v: 0}, {l: '90%+', v: 90}, {l: '95%+', v: 95}].map(opt => (
                <button 
                  key={opt.l} 
                  onClick={() => setMinSatisfaction(opt.v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${minSatisfaction === opt.v ? 'bg-primary text-white border-primary' : 'bg-white text-text-secondary border-border hover:border-primary/50'}`}
                >
                  {opt.l}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Doctor Grid */}
        <div className="flex-1 w-full space-y-4">
          {filteredDoctors.length === 0 ? (
            <div className="bg-white border border-border rounded-xl p-10 text-center">
              <Activity size={40} className="mx-auto text-text-muted mb-4" />
              <h3 className="text-lg font-bold text-text-primary mb-2">No doctors found</h3>
              <p className="text-text-secondary text-sm mb-4">Try adjusting your filters to see more results across India.</p>
              <button 
                onClick={() => { setSelectedCity(''); setSelectedSpecs([]); setMinSatisfaction(0); }}
                className="px-4 py-2 bg-primary-light text-primary font-medium rounded-lg hover:bg-primary-light/80 transition-colors text-sm"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            filteredDoctors.map(doctor => (
              <div key={doctor.id} className="card-base card-hover p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start bg-white">
                
                {/* Avatar */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold text-2xl flex-shrink-0 border border-primary/10">
                  {doctor.name.split(' ').pop()[0]}
                </div>

                {/* Info Container */}
                <div className="flex-1 min-w-0 w-full">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-1">
                    <h2 className="text-lg sm:text-xl font-bold text-text-primary truncate pr-2">
                      {doctor.name}
                    </h2>
                    {doctor.nmc_verified && (
                      <span className="flex-shrink-0 inline-flex items-center gap-1 px-2 py-1 bg-success-light text-success border border-success/20 rounded text-[10px] font-bold uppercase tracking-wide">
                        <ShieldCheck size={12} strokeWidth={2.5} /> NMC Verified
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm font-medium text-primary mb-1">{doctor.specialisation}</p>
                  <p className="text-xs text-text-secondary flex items-center gap-1.5 mb-4 truncate">
                    <MapPin size={12} className="text-text-muted flex-shrink-0" />
                    {doctor.clinic_name}, {doctor.area}, {doctor.city}
                  </p>

                  {/* Trust Metrics */}
                  <div className="bg-bg-alt rounded-lg p-3 grid grid-cols-2 gap-2 sm:gap-4 mb-4 border border-border-light">
                    <div>
                      <div className="flex items-center gap-1 text-xs text-text-muted mb-1"><Star size={12} className="text-warning"/> Satisfaction</div>
                      <div className="font-bold text-success flex items-center gap-1 text-sm">
                        {doctor.satisfaction_rate}% 
                        <span className="text-text-muted text-xs font-normal">({doctor.total_reviews} verified)</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-xs text-text-muted mb-1"><Calendar size={12} className="text-primary"/> Experience</div>
                      <div className="font-bold text-text-primary text-sm">{doctor.experience} years</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {doctor.conditions.slice(0,3).map(c => (
                      <span key={c} className="px-2 py-1 bg-white border border-border text-text-secondary text-[10px] sm:text-xs rounded-md shadow-sm whitespace-nowrap">
                        {c}
                      </span>
                    ))}
                    {doctor.conditions.length > 3 && (
                      <span className="px-2 py-1 bg-bg text-text-muted text-[10px] sm:text-xs rounded-md">
                        +{doctor.conditions.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-border-light mt-auto">
                    <div className="w-full sm:w-auto text-center sm:text-left">
                      <span className="text-lg font-bold text-text-primary">₹{doctor.fee}</span>
                      <span className="text-xs text-text-muted ml-1">consultation</span>
                    </div>
                    <div className="flex w-full sm:w-auto gap-2">
                      <button 
                        onClick={() => navigate(`/doctor/${doctor.id}`)}
                        className="flex-1 sm:flex-none px-4 py-2 bg-white text-primary border border-border hover:border-primary hover:bg-primary-light rounded-lg text-sm font-medium transition-colors text-center"
                      >
                        View Profile
                      </button>
                      <button 
                        onClick={() => navigate(`/doctor/${doctor.id}?book=true`)}
                        className="flex-1 sm:flex-none px-6 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors shadow-sm text-center flex items-center justify-center gap-1"
                      >
                        Book <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
