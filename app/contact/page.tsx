'use client';
import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Facebook } from 'lucide-react';

const FACEBOOK_URL = 'https://www.facebook.com/p/Lohana-skin-care-clinic-garden-100064235071998/';
const WHATSAPP_CHANNEL = 'https://whatsapp.com/channel/0029VbCkVLE545uqfwpt6I0Q';
const WHATSAPP_PHONE = '923062012125';
const ADDRESS = 'Shop # 8, Al-Zahra Arcade, Opp. Karachi Banquet Nisther Road, Garden East, Karachi, Pakistan';
const MAPS_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.9!2d67.0384!3d24.8556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e7e3b3e3b3b%3A0x3b3e3b3e3b3e3b3e!2sNisther%20Rd%2C%20Garden%20East%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s';

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactPage() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const set = (f: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [f]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*New Message – Lohana Skin Care*\n\n*Name:* ${form.name}\n*Email:* ${form.email}\n\n*Message:*\n${form.message}`;
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setStatus('success');
    setForm({ name: '', email: '', message: '' });
  };

  const info = [
    { icon: MapPin, label: 'Address', value: ADDRESS, href: `https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}` },
    { icon: Phone, label: 'Phone', value: '+923062012125', href: 'tel:+923062012125' },
    { icon: Mail, label: 'Email', value: 'info@lohanaskin.com', href: 'mailto:info@lohanaskin.com' },
    { icon: Clock, label: 'Hours', value: 'Mon–Sat: 12:00 PM – 4:00 PM', href: null },
  ];

  return (
    <>
      <section
        className="pt-36 pb-20 text-center"
        style={{ background: 'linear-gradient(135deg, #e8f9fb 0%, #c8f0f5 100%)' }}
      >
        <div className="max-w-xl mx-auto px-6">
          <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
          <h1 className="section-title">Contact Us</h1>
          <p className="text-slate-500 leading-relaxed">Have a question or want to book an appointment? We're here to help.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <h2 className="font-display text-3xl mb-8" style={{ color: '#0d4a52' }}>Clinic Information</h2>
            <div className="space-y-6 mb-8">
              {info.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--brand-pale)' }}>
                    <Icon size={18} style={{ color: 'var(--brand)' }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                        className="text-slate-700 text-sm hover:text-teal-700 transition-colors">{value}</a>
                    ) : (
                      <p className="text-slate-700 text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mb-8">
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                style={{ background: 'var(--brand-pale)', color: 'var(--brand)' }}>
                <Facebook size={16} /> Facebook
              </a>
              <a href={WHATSAPP_CHANNEL} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                style={{ background: '#dcfce7', color: '#16a34a' }}>
                <WhatsAppIcon size={16} /> WhatsApp Channel
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden border border-teal-100" style={{ height: 260 }}>
              <iframe
                src={MAPS_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lohana Skin Care Clinic location"
              />
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="font-display text-3xl mb-8" style={{ color: '#0d4a52' }}>Send a Message</h2>
            {status === 'success' ? (
              <div className="rounded-2xl p-10 text-center" style={{ background: 'var(--brand-pale)' }}>
                <span className="text-5xl block mb-4">💌</span>
                <h3 className="font-display text-2xl mb-2" style={{ color: '#0d4a52' }}>Message Sent!</h3>
                <p className="text-slate-500 text-sm">We'll get back to you within 24 hours.</p>
                <button className="btn-primary mt-6" onClick={() => setStatus('idle')}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                  <input type="text" required className="input-field" placeholder="Your name"
                    value={form.name} onChange={set('name')} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                  <input type="email" required className="input-field" placeholder="you@email.com"
                    value={form.email} onChange={set('email')} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Message *</label>
                  <textarea required className="input-field resize-none" rows={6}
                    placeholder="How can we help you?"
                    value={form.message} onChange={set('message')} />
                </div>
                {status === 'error' && (
                  <p className="text-red-500 text-sm bg-red-50 px-4 py-3 rounded-xl">Something went wrong.</p>
                )}
                <button type="submit"
                  className="btn-primary w-full justify-center py-4">
                  <span>Send via WhatsApp</span> <WhatsAppIcon size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
