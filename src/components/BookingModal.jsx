import { useState } from 'react';
import { X, CheckCircle2, Clock } from 'lucide-react';

export default function BookingModal({ doctor, isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', time: '', reason: '', firstVisit: true });
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Name required';
    if (!formData.phone.match(/^[6-9]\d{9}$/)) e.phone = '10-digit phone required';
    if (!formData.date) e.date = 'Date required';
    if (!formData.time) e.time = 'Time slot required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-text-primary/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-xl shadow-modal w-full max-w-md flex flex-col max-h-[90vh] z-10 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-bg-alt flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
              {doctor.name.split(' ').pop()[0]}
            </div>
            <div className="min-w-0 pr-2">
              <h3 className="font-bold text-text-primary truncate leading-tight">{doctor.name}</h3>
              <p className="text-xs text-text-secondary truncate">{doctor.specialisation}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 -mr-2 text-text-muted hover:text-text-primary transition-colors flex-shrink-0">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1">
          {success ? (
            <div className="text-center py-8">
              <CheckCircle2 size={64} className="mx-auto text-success mb-4" />
              <h3 className="text-xl font-bold text-text-primary mb-2">Request Sent</h3>
              <p className="text-sm text-text-secondary mb-1">
                Ref: <span className="font-bold">DT-{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
              </p>
              <p className="text-sm text-text-muted mb-8">Our team will confirm your slot via WhatsApp.</p>
              <button 
                onClick={onClose} 
                className="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <form id="booking-form" onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5">Full Name</label>
                  <input type="text" value={formData.name} onChange={e => setFormData(p => ({...p, name: e.target.value}))}
                    className={`w-full p-2.5 rounded-lg border text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ${errors.name ? 'border-danger bg-danger-light/30' : 'border-border bg-white'}`} placeholder="Your name" />
                  {errors.name && <p className="text-[10px] text-danger mt-1 font-medium">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5">Mobile Number</label>
                  <input type="tel" value={formData.phone} onChange={e => setFormData(p => ({...p, phone: e.target.value}))}
                    className={`w-full p-2.5 rounded-lg border text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ${errors.phone ? 'border-danger bg-danger-light/30' : 'border-border bg-white'}`} placeholder="10-digit number" />
                  {errors.phone && <p className="text-[10px] text-danger mt-1 font-medium">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5">Date</label>
                  <input type="date" value={formData.date} onChange={e => setFormData(p => ({...p, date: e.target.value}))}
                    className={`w-full p-2.5 rounded-lg border text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ${errors.date ? 'border-danger bg-danger-light/30' : 'border-border bg-white'}`} />
                  {errors.date && <p className="text-[10px] text-danger mt-1 font-medium">{errors.date}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5">Time Pref.</label>
                  <select value={formData.time} onChange={e => setFormData(p => ({...p, time: e.target.value}))}
                    className={`w-full p-2.5 rounded-lg border text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ${errors.time ? 'border-danger bg-danger-light/30' : 'border-border bg-white'}`}
                  >
                    <option value="">Select slot...</option>
                    <option value="Morning">Morning (9am-1pm)</option>
                    <option value="Afternoon">Afternoon (1pm-5pm)</option>
                    <option value="Evening">Evening (5pm-9pm)</option>
                  </select>
                  {errors.time && <p className="text-[10px] text-danger mt-1 font-medium">{errors.time}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5">Is this your first visit?</label>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setFormData(p => ({...p, firstVisit: true}))}
                    className={`flex-1 py-2 rounded border text-sm font-medium transition-colors ${formData.firstVisit ? 'bg-primary-light border-primary text-primary' : 'bg-white border-border text-text-secondary'}`}
                  >Yes</button>
                  <button type="button" onClick={() => setFormData(p => ({...p, firstVisit: false}))}
                    className={`flex-1 py-2 rounded border text-sm font-medium transition-colors ${!formData.firstVisit ? 'bg-primary-light border-primary text-primary' : 'bg-white border-border text-text-secondary'}`}
                  >No</button>
                </div>
              </div>

              <div className="bg-warning-light p-3 rounded-lg border border-warning/20 flex gap-2.5 items-start mt-2">
                <Clock size={16} className="text-warning flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-warning-dark leading-snug">Requests are subject to availability. You pay ₹{doctor.fee} directly at the clinic.</p>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        {!success && (
          <div className="p-4 border-t border-border bg-bg-alt flex-shrink-0">
            <button 
              type="submit" 
              form="booking-form"
              className="w-full py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary-dark transition-colors shadow-sm"
            >
              Request Appointment
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
