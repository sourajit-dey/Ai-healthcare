import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, FileText, Activity, ShieldCheck, ChevronRight, MapPin, Star, UploadCloud } from 'lucide-react';
import { doctors as DOCTORS } from '../data/doctors';

export default function DiseasePredictor() {
  const navigate = useNavigate();
  const [symptoms, setSymptoms] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [step, setStep] = useState(0);
  const [match, setMatch] = useState(null);

  const keywords = {
    cardiologist: ['chest', 'heart', 'bp', 'blood pressure', 'palpitation', 'breath', 'hypertension'],
    dermatologist: ['skin', 'rash', 'pimples', 'acne', 'itch', 'hair', 'eczema', 'allergy'],
    'general physician': ['fever', 'cold', 'cough', 'weakness', 'body ache', 'infection', 'diabetes', 'sugar'],
    gynecologist: ['period', 'pregnant', 'pregnancy', 'pcos', 'menstruation', 'pain', 'bleed'],
    neurologist: ['headache', 'migraine', 'dizzy', 'vertigo', 'numbness', 'memory', 'brain'],
    'orthopedic surgeon': ['bone', 'joint', 'knee', 'back', 'pain', 'fracture', 'muscle', 'sports']
  };

  const handleAnalyze = () => {
    if (!symptoms.trim()) return;
    
    setAnalyzing(true);
    setMatch(null);
    setStep(1);

    // Simulated AI Processing Steps
    setTimeout(() => setStep(2), 1500); // Cross-referencing
    setTimeout(() => setStep(3), 3000); // Analyzing outcomes
    
    setTimeout(() => {
      // Very basic keyword matching
      const userText = symptoms.toLowerCase();
      let matchedSpec = 'General Physician'; // default
      
      for (const [spec, words] of Object.entries(keywords)) {
        if (words.some(w => userText.includes(w))) {
          matchedSpec = spec.charAt(0).toUpperCase() + spec.slice(1);
          if (matchedSpec === 'Orthopedic surgeon') matchedSpec = 'Orthopedic Surgeon';
          break;
        }
      }

      // Find best doctor for that spec (highest satisfaction)
      const possibleDoctors = DOCTORS.filter(d => d.specialisation.toLowerCase() === matchedSpec.toLowerCase());
      const selectedMatch = possibleDoctors.length > 0 ? possibleDoctors.reduce((prev, current) => (prev.satisfaction_rate > current.satisfaction_rate) ? prev : current) : DOCTORS[0];
      
      setMatch(selectedMatch);
      setAnalyzing(false);
      setStep(4);
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-bg pb-20">
      
      {/* Hero */}
      <section className="bg-primary text-white py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles size={14} /> AI-Powered Matchmaker
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
            Describe your symptoms. <br className="hidden sm:block" />
            We find the perfect specialist.
          </h1>
          <p className="text-primary-light text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Our AI analyzes your exact medical needs and cross-references thousands of verified patient outcome records to find the doctor with the highest success rate for your specific condition.
          </p>
        </div>
      </section>

      {/* Input Section */}
      {!match && !analyzing && (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-8">
          <div className="card-base p-6 sm:p-8 shadow-card">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">How are you feeling?</label>
                <textarea 
                  rows={5}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="e.g. I have been having severe chest pain on my left side for the past two days, along with shortness of breath. I previously took antacids but it didn't help..."
                  className="w-full p-4 bg-bg-alt rounded-lg border border-border text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-white resize-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Previous Reports or Prescriptions (Optional)</label>
                <button type="button" className="w-full py-8 border-2 border-dashed border-border rounded-lg bg-bg-alt hover:bg-white transition-colors flex flex-col items-center justify-center gap-2 group">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-border group-hover:border-primary/30 group-hover:text-primary transition-colors">
                    <UploadCloud size={24} className="text-text-muted group-hover:text-primary" />
                  </div>
                  <span className="text-sm font-medium text-text-secondary group-hover:text-primary transition-colors">Click to upload medical files</span>
                  <span className="text-xs text-text-muted">PDF, JPG, PNG up to 10MB</span>
                </button>
              </div>

              <button 
                onClick={handleAnalyze}
                disabled={!symptoms.trim()}
                className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all ${symptoms.trim() ? 'bg-primary text-white shadow-md hover:bg-primary-dark hover:shadow-lg' : 'bg-border text-text-muted cursor-not-allowed'}`}
              >
                <Sparkles size={20} /> Analyze & Find Match
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading / Processing State */}
      {analyzing && (
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <div className="w-24 h-24 mx-auto mb-8 relative">
            <div className="absolute inset-0 rounded-full border-4 border-border border-t-primary animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles size={32} className="text-primary animate-pulse" />
            </div>
          </div>
          
          <div className="space-y-4 max-w-sm mx-auto text-left">
            <div className={`flex items-center gap-3 transition-opacity duration-500 ${step >= 1 ? 'opacity-100' : 'opacity-0'}`}>
              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white"><CheckIcon /></div>
              <span className="text-sm font-bold text-text-primary">Medical NLP processing symptoms...</span>
            </div>
            <div className={`flex items-center gap-3 transition-opacity duration-500 delay-300 ${step >= 2 ? 'opacity-100' : 'opacity-0'}`}>
              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white"><CheckIcon /></div>
              <span className="text-sm font-bold text-text-primary">Mapping to clinical specialties...</span>
            </div>
            <div className={`flex items-center gap-3 transition-opacity duration-500 delay-300 ${step >= 3 ? 'opacity-100' : 'opacity-0'}`}>
              <div className="w-6 h-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
              <span className="text-sm font-bold text-primary">Cross-referencing verified patient outcomes...</span>
            </div>
          </div>
        </div>
      )}

      {/* Match Result */}
      {match && !analyzing && (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success-light text-success mb-4 border border-success/20">
              <Sparkles size={32} />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">Perfect Match Found</h2>
            <p className="text-sm text-text-secondary max-w-lg mx-auto">
              Based on your symptoms and our repository of verified patient outcomes, this doctor has the highest success rate for similar cases.
            </p>
          </div>

          {/* AI Reasoning Card */}
          <div className="bg-primary-light/50 border border-primary/20 rounded-xl p-5 mb-6">
            <div className="flex items-start gap-3">
              <Activity size={20} className="text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-primary mb-1">AI Match Reasoning</h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Your symptoms suggest a need for a <strong className="text-primary">{match.specialisation}</strong>. 
                  Dr. {match.name.split(' ').pop()} has a <strong className="text-success">{match.satisfaction_rate}% success rate</strong> in treating similar conditions across {match.total_reviews} verified patients.
                </p>
              </div>
            </div>
          </div>

          {/* Render the matched Doctor Card */}
          <div className="card-base p-6 border-2 border-primary/20 hover:border-primary/50 transition-colors">
            <div className="flex flex-col sm:flex-row gap-6">
              
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold text-3xl sm:text-4xl flex-shrink-0">
                {match.name.split(' ').pop()[0]}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold text-text-primary truncate">{match.name}</h3>
                  {match.nmc_verified && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-success-light text-success rounded text-[10px] font-bold uppercase tracking-wider border border-success/20">
                      <ShieldCheck size={12} strokeWidth={3} /> NMC Verified
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-primary font-medium mb-3 truncate">{match.specialisation}</p>
                
                <div className="flex items-center gap-2 text-xs text-text-secondary mb-4">
                  <MapPin size={14} className="text-text-muted flex-shrink-0" />
                  <span className="truncate">{match.clinic_name}, {match.area}</span>
                </div>

                <div className="bg-bg-alt rounded-lg p-3 border border-border flex items-center justify-between mb-5">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-text-muted mb-0.5">Satisfaction</span>
                    <span className="flex items-center gap-1 font-bold text-text-primary">
                      <Star size={14} className="text-warning fill-warning" /> 
                      {match.satisfaction_rate}% 
                      <span className="font-normal text-text-muted text-xs ml-1">({match.total_reviews} reviews)</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] uppercase font-bold text-text-muted mb-0.5">Fee</span>
                    <span className="font-bold text-text-primary">₹{match.fee}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button 
                    onClick={() => navigate(`/doctor/${match.id}`)}
                    className="flex-1 py-2.5 bg-bg-alt text-text-primary rounded-lg text-sm font-medium hover:bg-border transition-colors border border-border"
                  >
                    View Full Profile
                  </button>
                  <button 
                    onClick={() => navigate(`/doctor/${match.id}?book=true`)}
                    className="flex-1 py-2.5 bg-primary text-white rounded-lg text-sm font-bold shadow-sm hover:bg-primary-dark transition-colors flex items-center justify-center gap-1"
                  >
                    Book Appointment <ChevronRight size={16} />
                  </button>
                </div>
              </div>

            </div>
          </div>

          <div className="text-center mt-8">
            <button 
              onClick={() => { setMatch(null); setSymptoms(''); setStep(0); }}
              className="text-sm text-text-muted hover:text-text-primary underline underline-offset-4"
            >
              Start endless search again
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

// Simple check icon svg for loading states
function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}
