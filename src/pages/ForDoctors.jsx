import { useState } from 'react';
import { ShieldCheck, TrendingUp, Users, CheckCircle2, Award, Target, ChevronRight } from 'lucide-react';

export default function ForDoctors() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', clinic: '', city: '', phone: '', specialisation: '' });

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="pb-20">
      
      {/* Hero */}
      <section className="bg-text-primary text-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider mb-8">
            <Award size={14} /> For Medical Professionals
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-6">
            Grow your practice with<br className="hidden sm:block" /> <span className="text-primary-light">verified patient outcomes</span>.
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            DocTrue connects outcome-driven doctors with patients who value real results — not just ad spend or generic ratings.
          </p>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {[
            { icon: TrendingUp, title: 'Outcome-Based Visibility', desc: 'Rank higher based on verified patient improvement rates, rewarding clinical excellence over marketing budgets.' },
            { icon: ShieldCheck, title: 'Authentic Reviews Only', desc: 'Every review is strictly booking-verified. Eliminate fake reviews and build unimpeachable trust.' },
            { icon: Users, title: 'Higher Quality Patients', desc: 'Patients who find you via DocTrue understand your specific expertise, leading to higher conversion and fewer no-shows.' },
          ].map((benefit, i) => (
            <div key={i} className="bg-white p-6 sm:p-8 rounded-xl border border-border shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center mb-6">
                <benefit.icon size={24} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">{benefit.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Eligibility Row */}
      <section className="bg-bg-alt py-12 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-text-primary mb-2">Platform Standards</h2>
            <p className="text-sm text-text-secondary">DocTrue maintains strict eligibility for listing</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            {[
              { icon: ShieldCheck, label: 'NMC/State Registered' },
              { icon: Target, label: 'Active Clinical Practice' },
              { icon: CheckCircle2, label: 'Transparent Reporting' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-white px-5 py-3 rounded-lg border border-border shadow-sm w-full sm:w-auto justify-center">
                <item.icon size={18} className="text-success" />
                <span className="text-sm font-bold text-text-primary">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-md mx-auto px-4 sm:px-6">
          {submitted ? (
            <div className="text-center bg-success-light border border-success/30 rounded-xl p-8 shadow-sm">
              <CheckCircle2 size={56} className="mx-auto text-success mb-4" />
              <h3 className="text-xl font-bold text-text-primary mb-2">Interest Registered</h3>
              <p className="text-sm text-text-secondary">Our onboarding team will contact you within 48 hours to discuss listing your practice.</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-border shadow-card p-6 sm:p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-text-primary mb-2">Claim Your Profile</h2>
                <p className="text-sm text-text-muted">Early listed doctors receive priority geography visibility.</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5">Full Name *</label>
                  <input type="text" required value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    className="w-full p-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5">Clinic Name *</label>
                  <input type="text" required value={form.clinic} onChange={e => setForm(p => ({ ...p, clinic: e.target.value }))}
                    className="w-full p-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5">City *</label>
                    <input type="text" required value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))}
                      className="w-full p-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5">Phone *</label>
                    <input type="tel" required value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                      className="w-full p-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wide mb-1.5">Specialisation</label>
                  <input type="text" value={form.specialisation} onChange={e => setForm(p => ({ ...p, specialisation: e.target.value }))}
                    className="w-full p-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
                </div>
                
                <button type="submit" className="w-full mt-2 py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary-dark transition-colors shadow-sm flex items-center justify-center gap-2">
                  Submit Details <ChevronRight size={18} />
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
