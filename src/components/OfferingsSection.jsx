import { 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { OFFERINGS_DATA } from '../data/sanctuaryData';


export default function OfferingsSection({
  stripInspectorActive
}) {
  const { livingEarthImmersion, soulMirrorSuite, upcomingGatherings } = OFFERINGS_DATA;

  const openBookingPage = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section 
      id="offerings"
      className="py-8 sm:py-10"
    >
      {/* Wix Strip Inspector Header Tag */}
      {stripInspectorActive && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
          <span className="wix-strip-badge">
            Wix Strip 05 • Dark Inset Container & Divided Offering Rows
          </span>
        </div>
      )}

      {/* Main Dark Inset Container from Reference */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="rounded-3xl bg-[#131914] text-white p-8 sm:p-12 lg:p-14 shadow-xl border border-white/10 space-y-8 sm:space-y-10 reveal-on-scroll">
          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-white/10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs text-[#D6E3CE] font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Direct Guidance & Living Gatherings</span>
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                1:1 Guidance & <span className="font-accent-light">Living Immersions.</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/75 max-w-2xl leading-relaxed">
                Available online via Zoom or in-person in sacred woodland. Every booking includes an <strong className="text-[#D6E3CE] font-medium">automated welcome &amp; first-session preparation package</strong> plus digital agreement confirmation.
              </p>
            </div>

            <button
              onClick={() => openBookingPage('https://foresttherapeutics.us/soulmirror-guidance')}
              className="px-6 py-3 rounded-full bg-white hover:bg-white/90 text-[#131914] font-medium text-xs sm:text-sm tracking-wide transition-all self-start md:self-auto shrink-0 shadow-sm hover-lift"
            >
              Book Session
            </button>
          </div>

          {/* Clean Horizontal Divided Row Items (Exactly matching reference's dark list) */}
          <div className="divide-y divide-white/10">
            {/* Row 1: Living Earth Immersion */}
            <div 
              onClick={() => openBookingPage('https://foresttherapeutics.us/living-earth-immersion')}
              className="py-6 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer group hover:bg-white/5 px-4 -mx-4 rounded-2xl transition-colors reveal-on-scroll stagger-1"
            >
              <div className="md:w-1/3">
                <div className="font-sans font-semibold text-lg sm:text-xl text-white group-hover:text-[#D6E3CE] transition-colors">
                  {livingEarthImmersion.title}
                </div>
                <div className="text-xs text-white/60 font-mono mt-0.5">
                  {livingEarthImmersion.duration} • Online Zoom or In-Person Woodland
                </div>
              </div>

              <div className="md:w-1/2 text-xs sm:text-sm text-white/70 line-clamp-2">
                {livingEarthImmersion.description}
              </div>

              <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                <span className="font-sans font-semibold text-lg sm:text-xl text-white">
                  {livingEarthImmersion.price}
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 group-hover:bg-[#D6E3CE] text-white group-hover:text-[#131914] text-xs font-medium transition-all flex items-center gap-1.5">
                  <span>Book Session</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Rows for SoulMirror Suite */}
            {soulMirrorSuite.map((session, sIdx) => {
              const staggerRow = sIdx === 0 ? 'stagger-2' : 'stagger-3';
              return (
                <div
                  key={session.id}
                  onClick={() => openBookingPage('https://foresttherapeutics.us/soulmirror-guidance')}
                  className={`py-6 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer group hover:bg-white/5 px-4 -mx-4 rounded-2xl transition-colors reveal-on-scroll ${staggerRow}`}
                >
                  <div className="md:w-1/3">
                    <div className="font-sans font-semibold text-lg sm:text-xl text-white group-hover:text-[#D6E3CE] transition-colors">
                      {session.title}
                    </div>
                    <div className="text-xs text-white/60 font-mono mt-0.5">
                      {session.duration} • {session.format}
                    </div>
                  </div>

                  <div className="md:w-1/2 text-xs sm:text-sm text-white/70 line-clamp-2">
                    {session.description}
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                    <span className="font-sans font-semibold text-lg sm:text-xl text-white">
                      {session.price}
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-white/10 group-hover:bg-[#D6E3CE] text-white group-hover:text-[#131914] text-xs font-medium transition-all flex items-center gap-1.5">
                      <span>Book Session</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Row 5: Upcoming Public Gatherings */}
            <div 
              onClick={() => openBookingPage('https://foresttherapeutics.us/')}
              className="py-6 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer group hover:bg-white/5 px-4 -mx-4 rounded-2xl transition-colors reveal-on-scroll stagger-4"
            >
              <div className="md:w-1/3">
                <div className="font-sans font-semibold text-lg sm:text-xl text-white group-hover:text-[#D6E3CE] transition-colors">
                  {upcomingGatherings[0].title}
                </div>
                <div className="text-xs text-[#D6E3CE] font-mono mt-0.5">
                  {upcomingGatherings[0].date}
                </div>
              </div>

              <div className="md:w-1/2 text-xs sm:text-sm text-white/70 line-clamp-2">
                {upcomingGatherings[0].description}
              </div>

              <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                <span className="font-sans font-semibold text-sm text-white/80">
                  {upcomingGatherings[0].pricing}
                </span>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-[#D6E3CE] group-hover:text-[#131914] transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
