import Link from 'next/link';
import { ArrowRight, Clock, CheckCircle } from 'lucide-react';

const services = [
  // ── HAIR TREATMENTS ──
  {
    emoji: '💉',
    title: 'PRP Hair with Biotin',
    duration: '60 min',
    price: 'PKR 8,000',
    desc: 'A powerful hair-restoration duo that combines Platelet-Rich Plasma (PRP) — drawn from your own blood and rich in growth factors — with Biotin (Vitamin B7) injections to stimulate dormant follicles, strengthen keratin infrastructure, and promote thicker, fuller hair growth.',
    includes: ['Blood draw & centrifuge', 'PRP preparation', 'Scalp injections', 'Biotin infusion', 'Post-care guidance'],
    tag: 'Hair',
    category: 'hair',
  },
  {
    emoji: '🧬',
    title: 'Korean Exosome for Hair',
    duration: '45–60 min',
    price: 'PKR 35,000',
    desc: 'Cutting-edge regenerative therapy using stem-cell-derived exosomes — nano-sized vesicles packed with growth factors and signaling molecules — sourced from advanced Korean biotech. Applied directly to the scalp to reactivate dormant follicles, reduce inflammation, improve blood circulation, and restore hair density without surgery.',
    includes: ['Scalp assessment', 'Exosome preparation', 'Microneedling delivery', 'Cooling & soothing treatment', 'Aftercare kit'],
    tag: 'New',
    category: 'hair',
  },

  // ── FACE & BODY AESTHETICS ──
  {
    emoji: '🪡',
    title: 'PDO Threads',
    duration: '60–90 min',
    price: 'From PKR 25,000',
    desc: 'Minimally invasive thread-lift using medical-grade Polydioxanone (PDO) sutures inserted beneath the skin to physically lift sagging tissue, stimulate collagen production, and restore youthful facial contour — with results that can last up to two years as the threads naturally dissolve.',
    includes: ['Facial assessment', 'Topical numbing', 'Thread placement', 'Lift & contouring', 'Post-procedure care'],
    tag: 'Premium',
    category: 'face',
  },
  {
    emoji: '💧',
    title: 'Skin Booster Exosomes',
    duration: '45 min',
    price: 'PKR 30,000',
    desc: 'Deep-hydration injectable treatment combining hyaluronic acid-based skin boosters with Korean exosome technology. Delivers growth factors, peptides, and regenerative molecules into the dermis to restore moisture, improve skin elasticity, brighten texture, and repair the skin barrier from within.',
    includes: ['Skin analysis', 'Topical numbing', 'Booster injections', 'Exosome infusion', 'SPF & aftercare'],
    tag: null,
    category: 'face',
  },
  {
    emoji: '✨',
    title: 'Botox',
    duration: '30 min',
    price: 'From PKR 18,000',
    desc: 'FDA-recognised botulinum toxin injections that temporarily relax overactive facial muscles to smooth dynamic wrinkles — forehead lines, crow\'s feet, frown lines, and more. Results emerge within days, peak at 1–2 weeks, and typically last 3–4 months for a refreshed, natural look.',
    includes: ['Facial mapping', 'Precise micro-injections', 'Forehead & brow', 'Crow\'s feet & glabella', 'Follow-up review'],
    tag: 'Most Popular',
    category: 'face',
  },
  {
    emoji: '💎',
    title: 'Fillers',
    duration: '30–60 min',
    price: 'From PKR 20,000',
    desc: 'Hyaluronic acid dermal fillers that restore lost volume, smooth deep lines, and enhance facial contours — from plumped lips and sculpted cheekbones to softened nasolabial folds. Results are immediate and natural-looking, with effects lasting 9–18 months depending on the area treated.',
    includes: ['Consultation & facial mapping', 'Topical numbing', 'Filler placement', 'Contouring & sculpting', 'Post-treatment review'],
    tag: null,
    category: 'face',
  },

  // ── IV / INJECTION WELLNESS ──
  {
    emoji: '🌿',
    title: 'Vitamin B-Complex',
    duration: '20–30 min',
    price: 'PKR 1,500',
    desc: 'An intramuscular or IV infusion of the full spectrum of B vitamins (B1, B2, B3, B5, B6, B7, B9, B12) to replenish depleted levels, support energy metabolism, strengthen hair and nail health, and improve overall cellular function — ideal for fatigue, stress, and nutritional deficiency.',
    includes: ['Health assessment', 'IM or IV administration', 'Full B-vitamin complex', 'Energy & vitality boost', 'Dietary advice'],
    tag: null,
    category: 'iv',
  },
  {
    emoji: '⚡',
    title: 'Vitamin B12 Injection',
    duration: '15 min',
    price: 'PKR 1,500',
    desc: 'A targeted intramuscular injection of methylcobalamin (Vitamin B12) to correct deficiency, enhance red blood cell production, support nerve function, and dramatically boost energy levels — particularly beneficial for those with fatigue, brain fog, or dietary restrictions limiting B12 intake.',
    includes: ['Deficiency screening', 'IM injection', 'Methylcobalamin dose', 'Energy & mood support', 'Follow-up plan'],
    tag: null,
    category: 'iv',
  },
  {
    emoji: '🔆',
    title: 'Glutathione Injection',
    duration: '20–30 min',
    price: 'PKR 3,500',
    desc: 'IV or IM glutathione — the body\'s master antioxidant — delivered at therapeutic concentrations to neutralise free radicals, support liver detoxification, reduce melanin production, and visibly brighten and even skin tone over a course of treatments.',
    includes: ['Pre-treatment assessment', 'IV or IM administration', 'Pharmaceutical-grade glutathione', 'Antioxidant & detox support', 'Treatment plan'],
    tag: null,
    category: 'iv',
  },
  {
    emoji: '🍊',
    title: 'Ascorbic Acid (Vit C Injection)',
    duration: '20–30 min',
    price: 'PKR 1,500',
    desc: 'High-dose intravenous Vitamin C (ascorbic acid) delivered directly into the bloodstream for maximum absorption. Stimulates collagen synthesis, amplifies the brightening effect of glutathione, supports immune function, and provides powerful antioxidant protection against cellular aging.',
    includes: ['Health screening', 'IV administration', 'High-dose Vitamin C', 'Collagen & immune boost', 'Skin brightening protocol'],
    tag: null,
    category: 'iv',
  },

  // ── ADVANCED FACIAL PROCEDURES ──
  {
    emoji: '🩸',
    title: 'PRP with Mesotherapy (Face)',
    duration: '60–75 min',
    price: 'PKR 6,000',
    desc: 'A synergistic facial treatment combining Platelet-Rich Plasma (PRP) — concentrated from your own blood — with mesotherapy microinjections of vitamins, hyaluronic acid, and brightening agents. Together they deeply nourish the dermis, stimulate collagen, reduce pigmentation, and restore a luminous, rejuvenated complexion.',
    includes: ['Blood draw & PRP prep', 'Mesotherapy cocktail', 'Microinjections', 'PRP application', 'Healing mask & SPF'],
    tag: null,
    category: 'face',
  },
  {
    emoji: '🔬',
    title: 'Microneedling with Whitening',
    duration: '60 min',
    price: 'PKR 4,000',
    desc: 'Medical-grade microneedling creates thousands of controlled micro-channels in the skin, dramatically enhancing absorption of a potent whitening complex — including Vitamin C, tranexamic acid, and brightening peptides — to reduce hyperpigmentation, even skin tone, refine pores, and stimulate collagen for smoother, brighter skin.',
    includes: ['Skin prep & numbing', 'Microneedling session', 'Whitening complex infusion', 'Brightening serum', 'SPF & aftercare'],
    tag: null,
    category: 'face',
  },
  {
    emoji: '🔬',
    title: 'Laser Therapy',
    duration: '30–60 min',
    price: 'From PKR 8,000',
    desc: 'State-of-the-art laser treatments for pigmentation, hair removal, skin resurfacing and more.',
    includes: ['Consultation', 'Patch test', 'Laser session', 'Cooling treatment', 'Aftercare kit'],
    tag: null,
    category: 'face',
  },
];

const categoryLabels: Record<string, string> = {
  hair: '💆 Hair Restoration',
  face: '✨ Face & Aesthetic Treatments',
  iv: '💉 IV & Injection Wellness',
};

const grouped = services.reduce<Record<string, typeof services>>((acc, s) => {
  if (!acc[s.category]) acc[s.category] = [];
  acc[s.category].push(s);
  return acc;
}, {});

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section
        className="pt-36 pb-20 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #e8f9fb 0%, #c8f0f5 100%)' }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">What We Offer</p>
          <h1 className="section-title">Our Treatments</h1>
          <p className="text-slate-500 leading-relaxed text-lg">
            Science-backed treatments for every skin type, performed by certified dermatologists.
          </p>
        </div>
      </section>

      {/* Services by category */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          {Object.entries(grouped).map(([cat, items]) => (
            <div key={cat}>
              <h2 className="text-2xl font-display mb-8 pb-3 border-b border-teal-100" style={{ color: '#0d4a52' }}>
                {categoryLabels[cat]}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((s) => (
                  <div
                    key={s.title}
                    className="card-hover relative rounded-2xl border border-teal-100 overflow-hidden bg-white"
                  >
                    {s.tag && (
                      <span
                        className="absolute top-5 right-5 text-xs font-bold px-3 py-1 rounded-full text-white"
                        style={{ background: 'var(--brand)' }}
                      >
                        {s.tag}
                      </span>
                    )}
                    <div className="p-8">
                      <span className="text-5xl block mb-5">{s.emoji}</span>
                      <h3 className="font-display text-2xl mb-1" style={{ color: '#0d4a52' }}>{s.title}</h3>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="flex items-center gap-1 text-xs text-teal-600">
                          <Clock size={13} /> {s.duration}
                        </span>
                        <span className="text-sm font-semibold" style={{ color: 'var(--brand)' }}>{s.price}</span>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed mb-6">{s.desc}</p>
                      <ul className="space-y-2 mb-8">
                        {s.includes.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                            <CheckCircle size={14} style={{ color: 'var(--brand)' }} />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <Link href="/book" className="btn-primary w-full justify-center text-sm">
                        Book This Treatment <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="py-16 bg-teal-50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="section-title">Not Sure Where to Start?</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Book a free skin consultation and our experts will recommend the perfect treatment plan for you.
          </p>
          <Link href="/book" className="btn-primary text-base px-10 py-4">
            Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
