import { ShieldCheck, Heart, Eye, Target, AlertTriangle } from 'lucide-react';

export default function About() {
  return (
    <div className="pb-20">
      
      {/* Hero */}
      <section className="bg-white border-b border-border py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold text-text-primary leading-tight mb-6">
            The doctor you choose should be <br className="hidden sm:block" />
            <span className="text-primary">backed by data.</span>
          </h1>
          <p className="text-text-secondary text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            DocTrue was built to solve a critical flaw in Indian healthcare discovery: the reliance on paid marketing and superficial star ratings over actual clinical outcomes.
          </p>
        </div>
      </section>

      {/* Story / Mission */}
      <section className="py-16 sm:py-20 max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Our Mission</h2>
        <div className="space-y-5 text-sm sm:text-base text-text-secondary leading-relaxed">
          <p>
            India produces some of the world's best medical professionals, yet patients often struggle to find the right specialist. The existing methods — aggregating 5-star reviews, prioritizing paid listings, or relying solely on word-of-mouth — fail to answer the most important question: <strong className="text-text-primary">Did this doctor actually help patients get better?</strong>
          </p>
          <p>
            DocTrue introduces a radically transparent, <strong className="text-text-primary">outcome-based review system</strong>. Instead of just rating a clinic's waiting room or staff politeness, our platform tracks specific conditions, improvement rates, and total visits required.
          </p>
          <p>
            By rigorously verifying that every review comes from a real, completed appointment, and exclusively listing NMC-registered practitioners, DocTrue provides the reliable data you need to make critical healthcare decisions with confidence.
          </p>
        </div>
      </section>

      {/* Core Differences Grid */}
      <section className="bg-bg-alt py-16 sm:py-20 border-y border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-text-primary">What makes DocTrue different</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {[
              { icon: Target, title: 'Outcome-Driven Metrics', desc: 'We capture specific data on whether patients actually improved, tracking clinical efficacy rather than superficial experience metrics.' },
              { icon: ShieldCheck, title: '100% Booking-Verified', desc: 'Every reviewer is cryptographically linked to a completed appointment. We completely eliminate fake and paid reviews.' },
              { icon: Eye, title: 'Unfiltered Transparency', desc: 'Negative reviews remain visible. We do not alter, hide, or manipulate data to protect premium provider subscriptions.' },
              { icon: Heart, title: 'Patient-First Architecture', desc: 'Our ranking algorithms are strictly data-driven. Doctors cannot pay to artificially boost their search position.' },
            ].map((d, i) => (
              <div key={i} className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col sm:flex-row gap-5 items-start">
                <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center flex-shrink-0">
                  <d.icon size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary mb-2">{d.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Disclaimer */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-bg border border-border rounded-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <AlertTriangle size={24} className="text-text-muted flex-shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-text-primary uppercase tracking-wide mb-3">Important Disclaimer</h3>
              <ul className="space-y-2 text-sm text-text-secondary leading-relaxed list-disc list-inside">
                <li>DocTrue is an information aggregation platform, <strong>not</strong> a provider of medical advice.</li>
                <li>Reviews reflect individual, subjective patient experiences. Outcomes vary significantly, and past performance does not guarantee future results.</li>
                <li>Always consult directly with a qualified, registered medical professional for diagnosis and treatment.</li>
                <li>NMC verification confirms active registration status at the time of onboarding, not continuous quality of care.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
