import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook } from 'lucide-react';

const FACEBOOK_URL = 'https://www.facebook.com/p/Lohana-skin-care-clinic-garden-100064235071998/';
const WHATSAPP_CHANNEL = 'https://whatsapp.com/channel/0029VbCkVLE545uqfwpt6I0Q';
const ADDRESS = 'Shop # 8, Al-Zahra Arcade, Opp. Karachi Banquet Nisther Road, Garden East, Karachi, Pakistan';

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-teal-900 text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <img src="/logo.png" alt="Lohana Skin Care" className="h-14 w-auto brightness-0 invert mb-4" />
            <p className="text-teal-200 text-sm leading-relaxed">
              Premium skin care treatments delivered with expertise and care.
            </p>
            <div className="flex gap-4 mt-5">
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href={WHATSAPP_CHANNEL} target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:text-white transition-colors" aria-label="WhatsApp Channel">
                <WhatsAppIcon size={20} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-lg mb-5 text-teal-100">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'About', 'Blog', 'Contact'].map((l) => (
                <li key={l}>
                  <Link
                    href={`/${l === 'Home' ? '' : l.toLowerCase()}`}
                    className="text-teal-300 hover:text-white text-sm transition-colors"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg mb-5 text-teal-100">Services</h4>
            <ul className="space-y-3 text-sm text-teal-300">
              {[
                'PRP Hair with Biotin',
                'Korean Exosome for Hair',
                'PDO Threads',
                'Botox & Fillers',
                'Skin Booster Exosomes',
                'Glutathione Injection',
                'Vitamin C Injection',
                'PRP with Mesotherapy',
                'Microneedling with Whitening',
                'Laser Therapy',
              ].map((s) => (
                <li key={s}>
                  <Link href="/services" className="hover:text-white transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg mb-5 text-teal-100">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-teal-300">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-light" />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex gap-3 text-sm text-teal-300">
                <Phone size={16} className="shrink-0 text-brand-light" />
                <a href="tel:+923062012125" className="hover:text-white transition-colors">+923062012125</a>
              </li>
              <li className="flex gap-3 text-sm text-teal-300">
                <Mail size={16} className="shrink-0 text-brand-light" />
                <a href="mailto:info@lohanaskin.com" className="hover:text-white transition-colors">info@lohanaskin.com</a>
              </li>
              <li className="flex gap-3 text-sm text-teal-300">
                <Facebook size={16} className="shrink-0 text-brand-light" />
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook Page</a>
              </li>
              <li className="flex gap-3 text-sm text-teal-300">
                <WhatsAppIcon size={16} />
                <a href={WHATSAPP_CHANNEL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors ml-0">WhatsApp Channel</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-teal-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-teal-400 text-sm">© {new Date().getFullYear()} Lohana Skin Care Clinic. All rights reserved.</p>
          <Link href="/book" className="btn-primary text-sm py-2">
            Book Appointment
          </Link>
        </div>
      </div>
    </footer>
  );
}
