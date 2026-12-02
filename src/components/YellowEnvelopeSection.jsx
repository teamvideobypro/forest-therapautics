import { useState } from 'react';
import { X, Check, CheckCircle2, Mail, Star, Landmark, Droplet, Wind, Flame } from 'lucide-react';

const LEVELS = [
  {
    levelNum: 1,
    badge: 'L1',
    element: 'EARTH & SOIL',
    title: 'Level 1: The Rooted Vessel',
    description: 'The physical body as sanctuary, somatic coherence, tree allies, soil microbiome.',
    featured: true,
    cta: 'Start Level 1',
    bullets: [
      'First yellow envelope ships within 48h',
      'Includes somatic field guide & seal'
    ]
  },
  {
    levelNum: 2,
    badge: 'L2',
    element: 'LIVING WATER',
    title: 'Level 2: The Water of Life',
    description: 'Fluid intelligence, tear-work, emotional clearing, heart-field resonance.',
    featured: false,
    cta: 'Enroll Level 2',
    bullets: [
      'Recommended after Level 1',
      'Heart-field & emotional alchemy'
    ]
  },
  {
    levelNum: 3,
    badge: 'L3',
    element: 'SACRED BREATH',
    title: 'Level 3: The Living Wind',
    description: 'The Sovereign Signal, analog culture, acoustic prayer, vocal coherence.',
    featured: false,
    cta: 'Enroll Level 3',
    bullets: [
      'Recommended after Level 2',
      'Acoustic prayer & analog discipline'
    ]
  },
  {
    levelNum: 4,
    badge: 'L4',
    element: 'HOLY LIGHT • ORDINATION',
    elementShort: 'HOLY LIGHT',
    title: 'Level 4: The Central Fire',
    description: 'The Two Ascensions unified, ministerial ordination, founding local sanctuaries.',
    featured: false,
    isFire: true,
    cta: 'Enroll Level 4',
    bullets: [
      'Capstone ministerial track',
      'Sanctuary leadership & ordination'
    ]
  }
];

function LevelIcon({ levelNum }) {
  if (levelNum === 1) {
    return (
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#EBF0EC] text-[#1B3B2B]" title="Earth & Soil">
        <Landmark className="w-4 h-4" />
      </span>
    );
  }
  if (levelNum === 2) {
    return (
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-sky-50 text-sky-800" title="Living Water">
        <Droplet className="w-4 h-4" />
      </span>
    );
  }
  if (levelNum === 3) {
    return (
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-teal-50 text-teal-800" title="Sacred Breath">
        <Wind className="w-4 h-4" />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-50 text-amber-700" title="Holy Light">
      <Flame className="w-4 h-4" />
    </span>
  );
}

export default function YellowEnvelopeSection() {
  const [sampleOpen, setSampleOpen] = useState(false);
  const [enrollLevel, setEnrollLevel] = useState(null);
  const [enrollSubmitted, setEnrollSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', address: '' });

  const openEnrollModal = (level) => {
    setEnrollLevel(level);
    setEnrollSubmitted(false);
  };

  const closeEnrollModal = () => {
    setEnrollLevel(null);
    setEnrollSubmitted(false);
  };

  const handleEnrollSubmit = (e) => {
    e.preventDefault();
    setEnrollSubmitted(true);
    setTimeout(() => {
      closeEnrollModal();
      setFormData({ name: '', email: '', address: '' });
    }, 2400);
  };

  return (
    <div id="yellow-envelope" className="relative pt-4">
      {/* Subtle Decorative Background Watermark */}
      <div className="pointer-events-none -top-12 -right-24 w-80 h-80 rounded-full bg-[#E6A832]/10 blur-3xl absolute" />

      {/* 1. TOP HEADER & VALUE PROPOSITION */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#181715]/10 reveal-on-scroll">
        <div className="max-w-2xl">
          {/* Tactile Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#181715]/10 shadow-xs mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E6A832] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E6A832]" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-[#181715]/90">Correspondence by Mail</span>
            <span className="text-[#181715]/30">•</span>
            <span className="text-xs font-mono font-medium text-[#1B3B2B]">Pay-Per-Lesson</span>
          </div>

          {/* Editorial Title with Serif Italic Contrast */}
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#181715] leading-[1.08]">
            Yellow Envelope{' '}
            <span className="font-instrument italic font-normal text-[#1B3B2B] text-5xl sm:text-6xl tracking-normal">
              Seminary.
            </span>
          </h2>

          {/* High-Clarity Value Proposition */}
          <p className="mt-4 text-base sm:text-lg text-[#57534E] leading-relaxed">
            Tactile, self-paced mail-based spiritual training personally mailed by Telu'an.{' '}
            <strong className="font-semibold text-[#181715]">
              Month-to-month, pay-per-lesson with no commitment
            </strong>
            —move at your own pace.
          </p>
        </div>

        {/* Tactile Sample Preview Trigger Card (Conversion Booster) */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSampleOpen(true)}
            className="group relative inline-flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-[#FDF4E3] hover:bg-[#E6A832]/25 border border-[#E6A832]/40 text-[#181715] transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#E6A832] text-[#181715] shadow-inner group-hover:scale-105 transition-transform">
              <Mail className="w-5 h-5" />
            </span>
            <div className="text-left">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#B87E14] font-semibold">
                Peek Inside
              </div>
              <div className="text-sm font-semibold text-[#181715] flex items-center gap-1.5">
                <span>View Sample Postal Lesson</span>
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
              </div>
            </div>
          </button>
          <span className="text-xs text-[#8A847C] font-medium pl-1">
            See actual cotton paper &amp; syllabus inside
          </span>
        </div>
      </div>

      {/* 2. GUIDED PATHWAY INDICATOR */}
      <div className="mt-8 mb-6 flex flex-wrap items-center justify-between gap-4 reveal-on-scroll">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#57534E]">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1B3B2B] text-white text-[11px] font-bold shrink-0">
            1
          </span>
          <span>
            Begin with <strong className="text-[#181715]">Level 1</strong> to establish foundations, then advance sequentially through all four elements.
          </span>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs font-mono text-[#8A847C]">
          <span>EARTH</span>
          <span>→</span>
          <span>WATER</span>
          <span>→</span>
          <span>WIND</span>
          <span>→</span>
          <span>FIRE</span>
        </div>
      </div>

      {/* 3. 4-COLUMN CURRICULUM PROGRESSION GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        {LEVELS.map((lvl, idx) => {
          const staggerClass = `stagger-${idx + 1}`;
          if (lvl.featured) {
            return (
              <article
                key={lvl.levelNum}
                className={`relative flex flex-col justify-between rounded-3xl bg-white p-7 border-2 border-[#1B3B2B] shadow-[0_20px_40px_-12px_rgba(27,59,43,0.16)] hover-lift reveal-on-scroll ${staggerClass}`}
              >
                {/* Recommended Entry Ribbon */}
                <div className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1B3B2B] text-white text-[11px] font-semibold tracking-wide shadow-sm">
                  <Star className="w-3 h-3 text-[#E6A832] fill-current" />
                  <span>START HERE • ENTRY</span>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 pt-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#1B3B2B] text-white font-mono text-xs font-bold">
                        {lvl.badge}
                      </span>
                      <LevelIcon levelNum={lvl.levelNum} />
                    </div>
                    <div className="px-3 py-1 rounded-full bg-[#FDF4E3] border border-[#E6A832]/30 font-mono text-xs font-semibold text-[#181715]">
                      $25 <span className="text-[#57534E] font-normal">/ LESSON</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold tracking-widest uppercase text-[#1B3B2B]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1B3B2B]" />
                      <span>{lvl.element}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold text-[#181715] tracking-tight">
                      {lvl.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                    {lvl.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#181715]/10 space-y-2">
                    {lvl.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2 text-xs text-[#181715]/80">
                        <Check className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => openEnrollModal(lvl)}
                    className="group w-full py-3.5 px-5 rounded-2xl bg-[#1B3B2B] hover:bg-[#28523D] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                  >
                    <span>{lvl.cta}</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </article>
            );
          }

          return (
            <article
              key={lvl.levelNum}
              className={`relative flex flex-col justify-between rounded-3xl bg-white p-7 border border-[#181715]/10 ${
                lvl.isFire ? 'hover:border-[#E6A832]/60' : 'hover:border-[#1B3B2B]/40'
              } shadow-xs hover-lift reveal-on-scroll ${staggerClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FBF9F5] border border-[#181715]/10 text-[#181715] font-mono text-xs font-bold">
                      {lvl.badge}
                    </span>
                    <LevelIcon levelNum={lvl.levelNum} />
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[#FBF9F5] border border-[#181715]/10 font-mono text-xs font-medium text-[#57534E]">
                    $25 <span className="font-normal">/ LESSON</span>
                  </div>
                </div>

                <div className="mt-6">
                  <div
                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold tracking-widest uppercase ${
                      lvl.isFire ? 'text-[#B87E14]' : 'text-[#8A847C]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        lvl.levelNum === 2
                          ? 'bg-sky-700/60'
                          : lvl.levelNum === 3
                          ? 'bg-teal-700/60'
                          : 'bg-[#E6A832]'
                      }`}
                    />
                    <span>{lvl.element}</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold text-[#181715] tracking-tight">
                    {lvl.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                  {lvl.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#181715]/10 space-y-2">
                  {lvl.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2 text-xs text-[#8A847C]">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          lvl.isFire ? 'bg-[#E6A832]' : 'bg-[#181715]/25'
                        }`}
                      />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => openEnrollModal(lvl)}
                  className={`group w-full py-3.5 px-5 rounded-2xl bg-[#FBF9F5] border border-[#181715]/15 text-[#181715] font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                    lvl.isFire
                      ? 'hover:bg-[#FDF4E3] hover:border-[#E6A832]/50'
                      : 'hover:bg-[#EBF0EC] hover:border-[#1B3B2B]/30'
                  }`}
                >
                  <span>{lvl.cta}</span>
                  <span
                    className={`text-[#57534E] transition-transform duration-200 group-hover:translate-x-1 ${
                      lvl.isFire ? 'group-hover:text-[#B87E14]' : 'group-hover:text-[#1B3B2B]'
                    }`}
                  >
                    →
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* 4. TACTILE TRUST & REASSURANCE BAR */}
      <div className="mt-10 rounded-2xl bg-white/80 backdrop-blur-xs border border-[#181715]/10 p-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs reveal-on-scroll">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#EBF0EC] text-[#1B3B2B] shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#181715]">100% Analog &amp; Screen-Free Correspondence</p>
            <p className="text-xs text-[#57534E]">
              Printed on archival cotton stock, hand-stamped, and mailed directly to your doorstep.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#57534E]">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B3B2B]" />
            <span>No recurring lock-in</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B3B2B]" />
            <span>Pause or skip any month</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B3B2B]" />
            <span>Worldwide postal delivery</span>
          </span>
        </div>
      </div>

      {/* MODAL 1: INTERACTIVE SAMPLE POSTAL LESSON PREVIEW */}
      {sampleOpen && (
        <div
          onClick={() => setSampleOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181715]/60 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl bg-[#FBF9F5] border border-[#181715]/15 shadow-[0_25px_50px_-12px_rgba(184,126,20,0.25)] overflow-hidden animate-fadeIn"
          >
            {/* Top Yellow Envelope Flap Header */}
            <div className="bg-[#F5C65D] px-6 py-5 border-b border-[#B87E14]/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-md bg-[#181715] text-[#E6A832] text-[11px] font-mono font-bold tracking-wider uppercase">
                  POSTAL DISPATCH #01
                </span>
                <span className="text-sm font-semibold text-[#181715]">Inside the Yellow Envelope</span>
              </div>
              <button
                type="button"
                onClick={() => setSampleOpen(false)}
                className="w-8 h-8 rounded-full bg-[#181715]/10 hover:bg-[#181715]/20 flex items-center justify-center text-[#181715] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tactile Letter Sheet Content */}
            <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto space-y-6">
              <div className="relative rounded-2xl bg-white p-6 sm:p-8 border border-[#181715]/10 shadow-xs">
                {/* Decorative Postal Stamp */}
                <div className="float-right ml-4 mb-2 px-3 py-2 postal-stamp border border-[#E6A832]/40 text-center">
                  <div className="text-[9px] font-mono uppercase tracking-widest text-[#B87E14] font-bold">
                    TELU'AN POST
                  </div>
                  <div className="font-instrument italic text-lg text-[#1B3B2B] leading-tight my-0.5">
                    25¢ / L1
                  </div>
                  <div className="text-[8px] font-mono text-[#8A847C]">FIRST CLASS</div>
                </div>

                <div className="text-xs font-mono uppercase tracking-widest text-[#1B3B2B] font-semibold">
                  LEVEL 1 • LESSON 01 EXCERPT
                </div>
                <h3 className="mt-2 font-instrument text-3xl text-[#181715]">
                  On Returning to the Soil of the Body
                </h3>
                <p className="mt-4 text-[#57534E] leading-relaxed font-instrument text-lg">
                  "Before the mind can hold the flame of contemplation, the nervous system must remember the quiet weight of earth. Place this letter beside your morning tea—leave your phone in another room for twenty minutes..."
                </p>

                <div className="mt-6 pt-5 border-t border-dashed border-[#181715]/15 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#FBF9F5]">
                    <div className="font-semibold text-[#181715]">1. 12-Page Monograph</div>
                    <div className="text-[#57534E] mt-0.5">Printed on 120gsm warm cream cotton paper</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FBF9F5]">
                    <div className="font-semibold text-[#181715]">2. Somatic Field Card</div>
                    <div className="text-[#57534E] mt-0.5">Pocket-sized daily practice &amp; breath prompt</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FBF9F5]">
                    <div className="font-semibold text-[#181715]">3. Return Postcard</div>
                    <div className="text-[#57534E] mt-0.5">Optional handwritten reflection note to Telu'an</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#57534E]">Ready to receive Lesson 1 in your mailbox?</p>
                <button
                  type="button"
                  onClick={() => {
                    setSampleOpen(false);
                    openEnrollModal(LEVELS[0]);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#1B3B2B] hover:bg-[#28523D] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Start Level 1 ($25) →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: HIGH-CONVERSION ENROLLMENT MODAL */}
      {enrollLevel && (
        <div
          onClick={closeEnrollModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181715]/60 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-white border border-[#181715]/15 p-6 sm:p-8 shadow-2xl animate-fadeIn"
          >
            <button
              type="button"
              onClick={closeEnrollModal}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#FBF9F5] hover:bg-[#181715]/10 flex items-center justify-center text-[#181715] transition-colors cursor-pointer"
              aria-label="Close enrollment modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF0EC] text-[#1B3B2B] font-mono text-[11px] font-semibold uppercase tracking-wider">
              LEVEL {enrollLevel.levelNum} • {enrollLevel.elementShort || enrollLevel.element}
            </div>

            <h3 className="mt-3 text-2xl font-bold text-[#181715]">{enrollLevel.title}</h3>
            <p className="mt-1.5 text-sm text-[#57534E]">
              Pay-per-lesson postal dispatch. No long-term subscription—cancel or pause anytime with one click.
            </p>

            {/* Order Summary Box */}
            <div className="mt-5 p-4 rounded-2xl bg-[#FBF9F5] border border-[#181715]/10 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#57534E]">First Postal Lesson Packet</span>
                <span className="font-mono font-semibold text-[#181715]">$25.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#57534E]">Hand-Stamped Envelope Shipping</span>
                <span className="font-mono text-[#1B3B2B] font-medium">Included</span>
              </div>
              <div className="pt-2.5 border-t border-[#181715]/10 flex justify-between font-semibold text-[#181715]">
                <span>Due Today</span>
                <span className="font-mono text-base">$25.00</span>
              </div>
            </div>

            {!enrollSubmitted ? (
              <form onSubmit={handleEnrollSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#181715] mb-1">
                    Full Name (for envelope addressing)
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Clara Vance"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FBF9F5] border border-[#181715]/15 text-sm focus:outline-hidden focus:border-[#1B3B2B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#181715] mb-1">
                    Email Address (for dispatch tracking)
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="clara@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FBF9F5] border border-[#181715]/15 text-sm focus:outline-hidden focus:border-[#1B3B2B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#181715] mb-1">
                    Mailing Address
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Street address, City, State / Country, Postal Code"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FBF9F5] border border-[#181715]/15 text-sm focus:outline-hidden focus:border-[#1B3B2B]"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full py-3.5 px-5 rounded-2xl bg-[#1B3B2B] hover:bg-[#28523D] text-white font-semibold text-sm shadow-md transition-all cursor-pointer"
                >
                  Confirm &amp; Dispatch First Envelope →
                </button>
              </form>
            ) : (
              <div className="mt-4 p-4 rounded-2xl bg-[#EBF0EC] border border-[#1B3B2B]/20 text-center">
                <div className="text-[#1B3B2B] font-bold text-base">
                  ✓ Your Yellow Envelope is Reserved!
                </div>
                <p className="text-xs text-[#57534E] mt-1">
                  Telu'an will prepare and hand-stamp your first lesson within 48 hours.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
