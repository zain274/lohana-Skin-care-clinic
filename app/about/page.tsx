import Link from 'next/link';
import { ArrowRight, Award, Heart, Users } from 'lucide-react';

const values = [
  { icon: Heart, title: 'Patient-First Care', desc: 'Every treatment is personalized to your unique skin needs and goals.' },
  { icon: Award, title: 'Clinical Excellence', desc: 'We use only evidence-based treatments and FDA-approved products.' },
  { icon: Users, title: 'Trusted Community', desc: 'Over 5,000 clients trust us as their long-term skin care partner.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section
        className="pt-36 pb-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #e8f9fb 0%, #c8f0f5 100%)' }}
      >
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">Our Story</p>
            <h1 className="section-title">Dedicated to Your Skin's Health</h1>
            <p className="text-slate-600 leading-relaxed text-lg mb-6">
              Founded in 2012, Lohana Skin Care Clinic was born from a simple belief: everyone deserves
              healthy, radiant skin — backed by real science and delivered with genuine care.
            </p>
            <p className="text-slate-500 leading-relaxed mb-8">
              What started as a small consultation room has grown into Karachi's most trusted skin care
              destination, with a certified dermatologist and thousands of happy clients.
            </p>
            <Link href="/book" className="btn-primary">
              Book a Consultation <ArrowRight size={16} />
            </Link>
          </div>
          <div
            className="rounded-3xl flex items-end justify-center pt-8 px-8 overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #e0f7fa 0%, #0d9488 100%)', minHeight: '380px' }}
          >
            <img src="/doctor-chand.png" alt="Dr. Chand Ratanani" className="w-72 object-contain drop-shadow-2xl" style={{ maxHeight: '360px' }} />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-hover text-center p-8 rounded-2xl" style={{ background: 'var(--brand-pale)' }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: 'var(--brand)' }}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-display text-2xl mb-3" style={{ color: '#0d4a52' }}>{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor */}
      <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #f0fafb, #e8f9fb)' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">The Expert</p>
            <h2 className="section-title">Meet Our Doctor</h2>
          </div>

          <div className="relative bg-white rounded-3xl border border-teal-100 shadow-sm overflow-hidden">
            {/* Teal accent bar top */}
            <div className="h-2 w-full" style={{ background: 'var(--brand)' }} />

            <div className="md:flex items-end">
              {/* Doctor photo — transparent PNG on teal bg */}
              <div
                className="md:w-72 shrink-0 flex items-end justify-center pt-8 px-6"
                style={{ background: 'linear-gradient(160deg, #e0f7fa 0%, #b2ebf2 100%)', minHeight: '380px' }}
              >
                <img
                  src="/doctor-chand.png"
                  alt="Dr. Chand Ratanani"
                  className="w-full max-w-[240px] object-contain drop-shadow-xl"
                  style={{ maxHeight: '360px' }}
                />
              </div>

              {/* Info */}
              <div className="p-10 flex flex-col justify-center flex-1">
                <h3 className="font-display text-3xl mb-1" style={{ color: '#0d4a52' }}>Dr. Chand Ratanani</h3>
                <p className="text-brand text-xs font-semibold uppercase tracking-wider mb-6">
                  Founder & Lead Dermatologist
                </p>

                <p className="text-slate-500 text-sm leading-relaxed mb-7">
                  With over <strong className="text-slate-700">15 years of dermatology expertise</strong>, Dr. Chand Ratanani
                  is the founder and lead dermatologist at Lohana Skin Care Clinic, Karachi. A distinguished
                  member of the Pakistan Association of Dermatologists, he regularly participates in national
                  conferences — including <strong className="text-slate-700">PADCON 2024</strong> at Expo Centre Lahore —
                  staying at the forefront of advancing dermatological care.
                </p>

                <ul className="space-y-2.5 text-sm text-slate-600">
                  {[
                    '15+ years of clinical dermatology experience',
                    'Member, Pakistan Association of Dermatologists',
                    'Attendee, PADCON 2024 — Expo Centre Lahore',
                    'Expert in aesthetic & medical dermatology',
                    'Hair restoration, injectables & laser specialist',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-2 h-2 rounded-full shrink-0" style={{ background: 'var(--brand)' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="section-title">Start Your Skin Journey</h2>
          <p className="text-slate-500 mb-8">Book a consultation and let Dr. Ratanani create a personalized plan for you.</p>
          <Link href="/book" className="btn-primary text-base px-10 py-4">
            Book Appointment <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
