import { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { MapPin, Phone, Languages, Clock, ShieldCheck, ChevronRight, ThumbsUp, MessageSquarePlus, Activity, Star } from 'lucide-react';
import { getDoctorById, getOutcomeLabel, getOutcomeIcon } from '../data/doctors';
import BookingModal from '../components/BookingModal';
import ReviewModal from '../components/ReviewModal';

function SkeletonProfile() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex gap-5">
        <div className="w-20 h-20 rounded-full bg-border animate-pulse" />
        <div className="flex-1 space-y-3">
          <div className="h-6 bg-border w-2/3 max-w-[250px] animate-pulse rounded" />
          <div className="h-4 bg-border w-1/2 max-w-[150px] animate-pulse rounded" />
          <div className="h-3 bg-border border w-1/3 max-w-[100px] animate-pulse rounded" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1,2,3].map(i => <div key={i} className="h-24 bg-border animate-pulse rounded-xl" />)}
      </div>
    </div>
  );
}

export default function DoctorProfile() {
  const { id } = useParams();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  
  // Check if we should open booking modal immediately based on query params
  const searchParams = new URLSearchParams(location.search);
  const shouldOpenBook = searchParams.get('book') === 'true';
  
  const [bookingOpen, setBookingOpen] = useState(shouldOpenBook);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [conditionFilter, setConditionFilter] = useState('all');
  const [helpfulReviews, setHelpfulReviews] = useState({});
  const doctor = getDoctorById(id);

  useEffect(() => { 
    window.scrollTo(0, 0); 
    const t = setTimeout(() => setLoading(false), 500); 
    return () => clearTimeout(t); 
  }, [id]);

  if (loading) return <SkeletonProfile />;
  if (!doctor) return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-center">
      <Activity size={48} className="mx-auto text-text-muted mb-4" />
      <h2 className="text-xl font-bold text-text-primary mb-2">Doctor not found</h2>
      <p className="text-text-secondary mb-6">The profile you are looking for might have been removed.</p>
      <Link to="/doctors" className="px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">Return to Directory</Link>
    </div>
  );

  const filteredReviews = conditionFilter === 'all' 
    ? doctor.reviews 
    : doctor.reviews.filter(r => r.condition === conditionFilter);
    
  const uniqueConditions = [...new Set(doctor.reviews.map(r => r.condition))];

  const getOutcomeStyle = (o) => {
    if (o === 'fully_improved') return 'bg-success-light text-success border-success/20';
    if (o === 'partially_improved') return 'bg-warning-light text-warning border-warning/20';
    return 'bg-danger-light text-danger border-danger/20';
  };

  return (
    <div className="pb-20">
      <div className="bg-white border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-text-muted mb-6 overflow-x-auto whitespace-nowrap">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/doctors" className="hover:text-primary transition-colors">Doctors</Link>
            <ChevronRight size={14} />
            <span className="text-text-primary font-medium truncate">{doctor.name}</span>
          </nav>

          {/* Profile Header Card */}
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold text-3xl sm:text-4xl flex-shrink-0 border border-primary/10">
              {doctor.name.split(' ').pop()[0]}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-text-primary break-words">{doctor.name}</h1>
                {doctor.nmc_verified && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-success-light text-success rounded text-xs font-bold uppercase tracking-wide border border-success/20">
                    <ShieldCheck size={14} strokeWidth={2.5} /> NMC Verified
                  </span>
                )}
              </div>
              
              <p className="text-base text-text-secondary font-medium mb-1">{doctor.specialisation} · {doctor.qualification}</p>
              <p className="text-xs text-text-muted mb-5">Registration: {doctor.nmc_number}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-secondary">
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <span className="break-words leading-tight">{doctor.clinic_name}, {doctor.area}, {doctor.city}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone size={16} className="text-primary flex-shrink-0" />
                  <a href={`tel:${doctor.phone}`} className="hover:text-primary truncate">{doctor.phone}</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Languages size={16} className="text-primary flex-shrink-0" />
                  <span className="truncate">{doctor.languages.join(', ')}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock size={16} className="text-primary flex-shrink-0" />
                  <span>{doctor.experience} years experience</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Row - Strict flex layout to prevent overlap */}
          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-baseline gap-1.5 text-center sm:text-left w-full sm:w-auto">
              <span className="text-2xl font-bold text-text-primary">₹{doctor.fee}</span> 
              <span className="text-sm text-text-muted">consultation fee</span>
            </div>
            <button 
              onClick={() => setBookingOpen(true)}
              className="w-full sm:w-auto px-8 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              Book Appointment <ChevronRight size={18} />
            </button>
          </div>

        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 md:gap-6 mb-8">
          {[
            { value: `${doctor.satisfaction_rate}%`, label: 'Patient Satisfaction', icon: Star, color: 'text-warning' },
            { value: doctor.total_reviews, label: 'Verified Reviews', icon: ShieldCheck, color: 'text-success' },
            { value: doctor.avg_visits, label: 'Avg. Visits / Issue', icon: Activity, color: 'text-primary' },
          ].map((stat) => (
            <div key={stat.label} className="card-base p-4 sm:p-6 text-center">
              <stat.icon size={24} className={`mx-auto mb-2 ${stat.color} opacity-80 hidden sm:block`} />
              <p className="text-xl sm:text-3xl font-bold text-text-primary leading-tight">{stat.value}</p>
              <p className="text-[10px] sm:text-xs text-text-secondary mt-1 uppercase tracking-wider font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Two Column Layout for Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Col: Conditions */}
          <div className="md:col-span-1 space-y-6">
            <div className="card-base p-5 sm:p-6">
              <h2 className="text-lg font-bold text-text-primary mb-4 border-b border-border pb-2">Conditions Treated</h2>
              <div className="space-y-4">
                {doctor.condition_breakdown.map((cb) => (
                  <div key={cb.condition}>
                    <div className="flex justify-between items-baseline mb-1.5">
                      <span className="text-sm font-medium text-text-primary truncate pr-2">{cb.condition}</span>
                      <span className="text-xs font-bold text-success flex-shrink-0">{cb.rate}% improved</span>
                    </div>
                    <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                      <div className="h-full bg-success rounded-full" style={{ width: `${cb.rate}%` }} />
                    </div>
                    <p className="text-[10px] text-text-muted mt-1 text-right">{cb.count} patients</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary-light rounded-xl p-5 border border-primary/20 flex gap-3">
              <ShieldCheck size={24} className="text-primary flex-shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-primary mb-1">Authentic Reviews</h3>
                <p className="text-xs text-primary/80 leading-relaxed">All reviews are tied to verified bookings on DocTrue.</p>
              </div>
            </div>
          </div>

          {/* Right Col: Reviews */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
              <h2 className="text-lg font-bold text-text-primary">Patient Experiences ({doctor.total_reviews})</h2>
              
              <div className="flex flex-wrap items-center gap-2">
                <select 
                  value={conditionFilter} 
                  onChange={(e) => setConditionFilter(e.target.value)}
                  className="px-3 py-2 border border-border rounded-lg text-sm bg-white focus:outline-none focus:ring-1 focus:ring-primary text-text-primary min-w-[140px]"
                >
                  <option value="all">All conditions</option>
                  {uniqueConditions.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <button 
                  onClick={() => setReviewOpen(true)}
                  className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 bg-text-primary text-white rounded-lg text-sm font-medium hover:bg-text-secondary transition-colors"
                >
                  <MessageSquarePlus size={16} /> Write Review
                </button>
              </div>
            </div>

            {filteredReviews.length === 0 ? (
               <div className="card-base p-8 text-center text-text-secondary text-sm">No reviews found for this specific condition.</div>
            ) : (
              filteredReviews.map((review) => (
                <div key={review.id} className="card-base p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      {review.verified && <span className="flex items-center gap-1 text-success font-bold"><ShieldCheck size={12} strokeWidth={3} /> Verified</span>}
                      <span>• {review.month_year}</span>
                    </div>
                    <span className="text-xs text-text-muted bg-bg px-2 py-1 rounded-md">From {review.patient_area}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 bg-bg-alt p-3 rounded-lg border border-border">
                    <div className="min-w-0">
                      <p className="text-[10px] text-text-muted uppercase tracking-wide font-bold mb-0.5">Condition</p>
                      <p className="text-xs font-semibold text-text-primary truncate">{review.condition}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted uppercase tracking-wide font-bold mb-0.5">Outcome</p>
                      <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold border whitespace-nowrap ${getOutcomeStyle(review.outcome)}`}>
                        {getOutcomeIcon(review.outcome)} {getOutcomeLabel(review.outcome)}
                      </span>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted uppercase tracking-wide font-bold mb-0.5">Visits</p>
                      <p className="text-xs font-medium text-text-primary">{review.visits}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted uppercase tracking-wide font-bold mb-0.5">Revisit?</p>
                      <p className="text-xs font-medium text-text-primary">{review.would_revisit ? 'Yes, will return' : 'No'}</p>
                    </div>
                  </div>
                  
                  {review.comment && (
                    <p className="text-sm text-text-secondary leading-relaxed mb-4 border-l-2 border-primary/20 pl-4 py-1 italic">
                      "{review.comment}"
                    </p>
                  )}
                  
                  <div className="flex justify-end pt-3 border-t border-border-light">
                    <button 
                      onClick={() => setHelpfulReviews(prev => ({ ...prev, [review.id]: !prev[review.id] }))}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${helpfulReviews[review.id] ? 'bg-primary-light text-primary' : 'bg-white text-text-muted border border-border hover:bg-bg-alt'}`}
                    >
                      <ThumbsUp size={14} className={helpfulReviews[review.id] ? 'fill-current' : ''} /> 
                      {helpfulReviews[review.id] ? 'Helpful (1)' : 'Helpful?'}
                    </button>
                  </div>
                </div>
              ))
            )}
            
            <p className="text-xs text-text-muted text-center pt-4">End of reviews</p>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border shadow-lg sm:hidden z-30 flex items-center justify-between gap-4">
        <div className="font-bold text-text-primary">
          ₹{doctor.fee} <span className="text-xs text-text-muted font-normal block">consultation</span>
        </div>
        <button 
          onClick={() => setBookingOpen(true)}
          className="flex-1 py-3 bg-primary text-white rounded-lg font-medium text-sm flex items-center justify-center gap-1"
        >
          Book Now
        </button>
      </div>

      <BookingModal doctor={doctor} isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <ReviewModal doctor={doctor} isOpen={reviewOpen} onClose={() => setReviewOpen(false)} />
    </div>
  );
}
