import { useState } from 'react';
import { 
  Search, 
  Menu, 
  X, 
  ChevronDown
} from 'lucide-react';

export default function SanctuaryHeader({
  onOpenSoulCall,
  onOpenSearch,
  onNavigateSection
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleNavClick = (sectionId) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full px-3 sm:px-6 py-3 transition-all pointer-events-none">
      <div className="max-w-7xl mx-auto h-16 sm:h-18 px-4 sm:px-6 flex items-center justify-between gap-4 rounded-full bg-white/85 backdrop-blur-md border border-[#E8E5DD] shadow-xs pointer-events-auto">
        {/* Left: Brand Identity */}
        <div 
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 cursor-pointer group select-none shrink-0"
        >
          {/* Botanical Emblem */}
          <div className="w-9 h-9 rounded-full bg-[#131914] flex items-center justify-center text-[#D6E3CE] shadow-xs group-hover:scale-105 transition-transform">
            <svg viewBox="0 0 40 40" className="w-5 h-5 fill-none stroke-current" strokeWidth="1.7">
              <circle cx="20" cy="20" r="17" stroke="rgba(214,227,206,0.3)" />
              <path d="M20 7 C14 14 14 26 20 33 C26 26 26 14 20 7 Z" fill="rgba(214,227,206,0.2)" stroke="#D6E3CE" />
              <line x1="20" y1="11" x2="20" y2="29" stroke="#D6E3CE" />
              <circle cx="20" cy="20" r="2.2" fill="#F7F5F0" />
            </svg>
          </div>

          <div className="flex flex-col">
            <span className="font-sans font-semibold tracking-tight text-sm sm:text-base leading-tight text-[#131914]">
              Forest Therapeutics
            </span>
            <span className="tracking-[0.16em] text-[9px] text-[#656C64] uppercase font-medium">
              Eco-Christed Living
            </span>
          </div>
        </div>

        {/* Center: 6 Calm Pathways (Desktop) */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {/* 1. Home */}
          <button
            onClick={() => handleNavClick('hero')}
            className="px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs font-medium text-[#131914] hover:bg-[#F2EFE8] transition-colors whitespace-nowrap"
          >
            Home
          </button>

          {/* 2. Schools & University (Dropdown) */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('schools')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => handleNavClick('schools')}
              className="flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs font-medium text-[#131914] hover:bg-[#F2EFE8] transition-colors whitespace-nowrap"
            >
              <span>Schools & University</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0" />
            </button>

            {activeDropdown === 'schools' && (
              <div className="absolute top-full left-0 w-80 p-3 bg-white border border-[#E8E5DD] rounded-2xl shadow-xl z-50 animate-fadeIn mt-2">
                <div className="space-y-1">
                  <div 
                    onClick={() => handleNavClick('schools')}
                    className="p-3 rounded-xl hover:bg-[#F7F5F0] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-[#131914]">The School of Light</span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-[#131914]/8 text-[#131914] font-semibold">Month-to-Month</span>
                    </div>
                    <p className="text-[11px] text-[#656C64] mt-1 leading-relaxed">No commitment, cancel anytime • Digital campus & PATH Certification.</p>
                  </div>

                  <div 
                    onClick={() => handleNavClick('yellow-envelope')}
                    className="p-3 rounded-xl hover:bg-[#F7F5F0] cursor-pointer transition-colors border-l-2 border-[#D6E3CE]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-[#131914]">Yellow Envelope Seminary</span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-[#D6E3CE] text-[#131914] font-semibold">By Mail</span>
                    </div>
                    <p className="text-[11px] text-[#656C64] mt-1 leading-relaxed">Self-paced pay-per-lesson correspondence printed on Earth Yellow paper.</p>
                  </div>

                  <div 
                    onClick={() => handleNavClick('three-houses')}
                    className="p-3 rounded-xl hover:bg-[#F7F5F0] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-[#131914]">SkillSpring University</span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-[#F7F5F0] text-[#656C64] font-semibold">Portal</span>
                    </div>
                    <p className="text-[11px] text-[#656C64] mt-1 leading-relaxed">Structured courses, student tracking & certifications.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. 1:1 Guidance & Immersions */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('offerings')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => handleNavClick('offerings')}
              className="flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs font-medium text-[#131914] hover:bg-[#F2EFE8] transition-colors whitespace-nowrap"
            >
              <span>1:1 Guidance & Immersions</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0" />
            </button>

            {activeDropdown === 'offerings' && (
              <div className="absolute top-full left-0 w-72 p-3 bg-white border border-[#E8E5DD] rounded-2xl shadow-xl z-50 animate-fadeIn mt-2">
                <div className="space-y-1 text-xs">
                  <div 
                    onClick={() => handleNavClick('offerings')}
                    className="p-2.5 rounded-xl hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <div className="font-semibold text-[#131914] text-xs">SoulMirror Guidance</div>
                    <p className="text-[11px] text-[#656C64] mt-0.5">1:1 reflective sessions via Zoom or in-person ($296–$1,776)</p>
                  </div>
                  <div 
                    onClick={() => handleNavClick('offerings')}
                    className="p-2.5 rounded-xl hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <div className="font-semibold text-[#131914] text-xs">Living Earth Immersion</div>
                    <p className="text-[11px] text-[#656C64] mt-0.5">3.5-hr woodland alignment or remote attunement ($1,111)</p>
                  </div>
                  <div 
                    onClick={onOpenSoulCall}
                    className="p-2.5 rounded-xl bg-[#D6E3CE]/40 text-[#131914] cursor-pointer font-medium hover:bg-[#D6E3CE]/70"
                  >
                    ✨ Free Soul Connection Call (20 Min)
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. Events & Media */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('media')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => handleNavClick('media')}
              className="flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs font-medium text-[#131914] hover:bg-[#F2EFE8] transition-colors whitespace-nowrap"
            >
              <span>Events & Media</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0" />
            </button>

            {activeDropdown === 'media' && (
              <div className="absolute top-full left-0 w-72 p-3 bg-white border border-[#E8E5DD] rounded-2xl shadow-xl z-50 animate-fadeIn mt-2">
                <div className="space-y-1 text-xs">
                  <div 
                    onClick={() => handleNavClick('offerings')}
                    className="p-2.5 rounded-xl hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <span className="font-semibold text-[#131914] text-xs block">Wix Events & Gatherings</span>
                    <span className="text-[11px] text-[#656C64]">New Moon circles & Solstice open houses</span>
                  </div>
                  <div 
                    onClick={() => handleNavClick('media')}
                    className="p-2.5 rounded-xl hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <span className="font-semibold text-[#131914] text-xs block">A Circle of Light Podcast</span>
                    <span className="text-[11px] text-[#656C64]">Roku & Fire TV Ch 436 • Voices of New Earth</span>
                  </div>
                  <div 
                    onClick={() => handleNavClick('media')}
                    className="p-2.5 rounded-xl hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <span className="font-semibold text-[#131914] text-xs block">YouTube Teachings & Blog</span>
                    <span className="text-[11px] text-[#656C64]">Lightweight teachings & philosophical essays</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 5. Community */}
          <button
            onClick={() => handleNavClick('three-houses')}
            className="flex items-center gap-1.5 px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs font-medium text-[#131914] hover:bg-[#F2EFE8] transition-colors whitespace-nowrap"
          >
            <span>Community</span>
            <span className="text-[10px] font-mono px-2 py-0.2 bg-[#D6E3CE] text-[#131914] rounded-full font-bold">WithMe</span>
          </button>

          {/* 6. About Telu'an */}
          <button
            onClick={() => handleNavClick('founder')}
            className="px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs font-medium text-[#131914] hover:bg-[#F2EFE8] transition-colors whitespace-nowrap"
          >
            About Telu'an
          </button>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Search Trigger */}
          <button
            onClick={onOpenSearch}
            aria-label="Search sanctuary"
            className="p-2.5 rounded-full text-[#131914] hover:bg-[#F2EFE8] transition-colors"
            title="Search knowledge catalog"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Primary Action Button: Book a Session */}
          <button
            onClick={onOpenSoulCall}
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#131914] hover:bg-[#253026] text-white text-xs font-medium tracking-wide transition-all shadow-xs whitespace-nowrap"
          >
            <span>Book a Session</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2 rounded-full text-[#131914] hover:bg-[#F2EFE8]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 mx-auto max-w-7xl bg-white border border-[#E8E5DD] rounded-3xl shadow-2xl p-6 pointer-events-auto animate-fadeIn">
          <div className="flex flex-col gap-3 text-sm">
            <button
              onClick={() => handleNavClick('hero')}
              className="text-left font-medium text-[#131914] py-2 border-b border-[#E8E5DD]"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('schools')}
              className="text-left font-medium text-[#131914] py-2 border-b border-[#E8E5DD] flex items-center justify-between"
            >
              <span>Schools & University</span>
              <span className="text-xs font-mono text-[#656C64]">School of Light & Seminary</span>
            </button>
            <button
              onClick={() => handleNavClick('offerings')}
              className="text-left font-medium text-[#131914] py-2 border-b border-[#E8E5DD] flex items-center justify-between"
            >
              <span>1:1 Guidance & Immersions</span>
              <span className="text-xs font-mono text-[#656C64]">SoulMirror & Living Earth</span>
            </button>
            <button
              onClick={() => handleNavClick('media')}
              className="text-left font-medium text-[#131914] py-2 border-b border-[#E8E5DD] flex items-center justify-between"
            >
              <span>Events & Media</span>
              <span className="text-xs font-mono text-[#656C64]">Podcast & YouTube</span>
            </button>
            <button
              onClick={() => handleNavClick('three-houses')}
              className="text-left font-medium text-[#131914] py-2 border-b border-[#E8E5DD] flex items-center justify-between"
            >
              <span>Community</span>
              <span className="text-xs font-mono text-[#131914] bg-[#D6E3CE] px-2 py-0.5 rounded-full">WithMe</span>
            </button>
            <button
              onClick={() => handleNavClick('founder')}
              className="text-left font-medium text-[#131914] py-2 border-b border-[#E8E5DD]"
            >
              About Telu'an
            </button>
            <button
              onClick={() => handleNavClick('faq')}
              className="text-left font-medium text-[#131914] py-2 border-b border-[#E8E5DD]"
            >
              Knowledge Catalog & FAQ
            </button>

            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSoulCall();
                }}
                className="w-full py-3 rounded-full bg-[#131914] text-white font-medium text-center text-xs tracking-wide"
              >
                Book a Session
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
