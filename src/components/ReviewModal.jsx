import { useState } from 'react';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function ReviewModal({ doctor, isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [review, setReview] = useState({ condition: '', outcome: '', visits: '', communication: '', wouldRevisit: null, comment: '' });

  if (!isOpen) return null;

  const verifyOtp = () => {
    if (otp === '1234') { setStep(2); setOtpError(''); }
    else setOtpError('Invalid OTP (use 1234 for demo)');
  };

  const isFormValid = review.condition && review.outcome && review.visits && review.wouldRevisit !== null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-text-primary/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-xl shadow-modal w-full max-w-lg flex flex-col max-h-[90vh] z-10 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-bg-alt flex-shrink-0">
          <div>
            <h3 className="font-bold text-text-primary">Share your experience</h3>
            <p className="text-xs text-text-secondary truncate">Reviewing Dr. {doctor.name.split(' ').pop()}</p>
          </div>
          <button onClick={onClose} className="p-2 -mr-2 text-text-muted hover:text-text-primary transition-colors flex-shrink-0">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1">
          
          {/* Step 1: Verification */}
          {step === 1 && (
            <div className="py-4">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center">
                  <ShieldCheck size={32} className="text-primary" />
                </div>
              </div>
              <h4 className="text-lg font-bold text-center mb-2">Verify You're a Patient</h4>
              <p className="text-sm text-text-secondary text-center mb-6 max-w-sm mx-auto">
                DocTrue only accepts reviews from verified patients to maintain authenticity.
              </p>
              
              <div className="max-w-xs mx-auto">
                <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5 text-center">Enter Verification Code</label>
                <input 
                  type="text" 
                  value={otp} 
                  onChange={(e) => setOtp(e.target.value)} 
                  maxLength={4} 
                  placeholder="e.g. 1234"
                  className={`w-full p-3 rounded-lg border text-center text-lg tracking-[0.5em] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary mb-2 ${otpError ? 'border-danger bg-danger-light/30' : 'border-border'}`}
                />
                {otpError && <p className="text-xs text-danger text-center font-medium">{otpError}</p>}
                
                <button 
                  onClick={verifyOtp}
                  className="w-full mt-4 py-3 bg-text-primary text-white rounded-lg font-bold hover:bg-black transition-colors"
                >
                  Verify via SMS
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Form */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-2">What condition were you treated for?</label>
                <select 
                  value={review.condition} 
                  onChange={e => setReview(prev => ({...prev, condition: e.target.value}))}
                  className="w-full p-2.5 rounded-lg border border-border text-sm focus:outline-none focus:border-primary"
                >
                  <option value="">Select a condition...</option>
                  {doctor.conditions.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-2">Outcome (Did you improve?)</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button type="button" onClick={() => setReview(p => ({...p, outcome: 'fully_improved'}))}
                    className={`p-3 rounded-lg border text-sm text-center transition-colors ${review.outcome === 'fully_improved' ? 'bg-success-light border-success text-success-dark font-medium' : 'bg-bg border-border text-text-secondary hover:border-border-hover'}`}
                  >✅ Improved</button>
                  <button type="button" onClick={() => setReview(p => ({...p, outcome: 'partially_improved'}))}
                    className={`p-3 rounded-lg border text-sm text-center transition-colors ${review.outcome === 'partially_improved' ? 'bg-warning-light border-warning text-warning-dark font-medium' : 'bg-bg border-border text-text-secondary hover:border-border-hover'}`}
                  >🔄 Partial</button>
                  <button type="button" onClick={() => setReview(p => ({...p, outcome: 'no_improvement'}))}
                    className={`p-3 rounded-lg border text-sm text-center transition-colors ${review.outcome === 'no_improvement' ? 'bg-danger-light border-danger text-danger-dark font-medium' : 'bg-bg border-border text-text-secondary hover:border-border-hover'}`}
                  >❌ No Change</button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-2">Total Visits</label>
                  <select 
                    value={review.visits} 
                    onChange={e => setReview(p => ({...p, visits: e.target.value}))}
                    className="w-full p-2.5 rounded-lg border border-border text-sm focus:outline-none focus:border-primary"
                  >
                    <option value="">Select...</option>
                    <option value="1 visit">1 visit</option>
                    <option value="2-3 visits">2-3 visits</option>
                    <option value="4+ visits">4+ visits</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-2">Would you revisit?</label>
                  <div className="flex gap-2 h-[42px]">
                    <button type="button" onClick={() => setReview(p => ({...p, wouldRevisit: true}))}
                      className={`flex-1 rounded border text-sm transition-colors ${review.wouldRevisit === true ? 'bg-primary border-primary text-white font-medium' : 'bg-bg border-border text-text-secondary'}`}
                    >Yes</button>
                    <button type="button" onClick={() => setReview(p => ({...p, wouldRevisit: false}))}
                      className={`flex-1 rounded border text-sm transition-colors ${review.wouldRevisit === false ? 'bg-text-primary border-text-primary text-white font-medium' : 'bg-bg border-border text-text-secondary'}`}
                    >No</button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-2">Detailed Feedback (Optional)</label>
                <textarea 
                  rows={3} 
                  value={review.comment} 
                  onChange={e => setReview(p => ({...p, comment: e.target.value}))}
                  placeholder="How was the doctor's communication? Did the treatment plan work out?"
                  className="w-full p-3 rounded-lg border border-border text-sm focus:outline-none focus:border-primary resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 3: Success */}
          {step === 3 && (
            <div className="text-center py-10">
              <CheckCircle2 size={64} className="mx-auto text-success mb-4" />
              <h3 className="text-xl font-bold text-text-primary mb-2">Review Submitted</h3>
              <p className="text-sm text-text-secondary mb-6 max-w-xs mx-auto">Your review is being processed and will join the DocTrue database shortly.</p>
              <button onClick={onClose} className="px-8 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                Close
              </button>
            </div>
          )}
        </div>

        {/* Footer for Step 2 */}
        {step === 2 && (
          <div className="p-4 border-t border-border bg-bg-alt flex-shrink-0">
            <button 
              onClick={() => setStep(3)}
              disabled={!isFormValid}
              className={`w-full py-3 rounded-lg font-bold shadow-sm transition-colors ${isFormValid ? 'bg-primary text-white hover:bg-primary-dark' : 'bg-border text-text-muted cursor-not-allowed'}`}
            >
              Publish Review
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
