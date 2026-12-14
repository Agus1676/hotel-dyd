import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Tag } from 'lucide-react';
import { useHotelData } from '../context/HotelDataContext';

export function Hero() {
  const { cms, activePromotion } = useHotelData();
  const tabs = cms.hero_tabs;
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0]?.id ?? 'suites');

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];
  const displayImage = activeTab?.image || cms.hero_image;

  return (
    <section id="inicio" className="bg-[#FAF8F5] pt-4 pb-6 sm:pt-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Framed Rounded Container (20px) */}
        <div className="relative min-h-[520px] sm:min-h-[560px] lg:min-h-[600px] overflow-hidden rounded-[20px] bg-[#181A1B] text-[#FAF8F5]">
          <AnimatePresence mode="wait">
            <motion.img
              key={displayImage}
              src={displayImage}
              alt={activeTab?.title || cms.hero_headline}
              initial={{ opacity: 0.45, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.45 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              fetchPriority="high"
              width={1440}
              height={960}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          {/* Subtle Lateral & Bottom Vignette for Crisp Contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#181A1B]/88 via-[#181A1B]/52 to-[#181A1B]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#181A1B]/75 via-transparent to-transparent"
          />

          {/* Content Grid inside Framed Hero */}
          <div className="relative z-10 flex min-h-[520px] sm:min-h-[560px] lg:min-h-[600px] flex-col justify-between p-6 sm:p-10 lg:p-14 pb-16 sm:pb-20">
            {/* Top row: Translucent Pill + Active Promo */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                {cms.hero_badge}
              </span>

              {activePromotion && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A97E]/60 bg-[#181A1B]/75 px-3.5 py-1.5 text-xs font-medium text-[#FAF8F5] backdrop-blur-md">
                  <Tag size={12} className="text-[#C8A97E]" aria-hidden="true" />
                  <span>{activePromotion.titulo}</span>
                </span>
              )}
            </div>

            {/* Bottom row: Left Copy + Right Frosted-Glass 3-Tab Selector */}
            <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A97E]">
                  {cms.hero_eyebrow}
                </p>

                <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.04] text-white sm:text-5xl lg:text-[3.7rem]">
                  {cms.hero_headline}
                </h1>

                <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#FAF8F5]/85">
                  {cms.hero_subheadline}
                </p>
              </div>

              {/* Bottom-Right Interactive Frosted Glass 3-Tab Selector */}
              <div className="lg:col-span-5 flex flex-col items-stretch lg:items-end">
                <div className="w-full max-w-md rounded-2xl border border-white/20 bg-[#181A1B]/55 p-3.5 backdrop-blur-md">
                  <div className="grid grid-cols-3 gap-1.5" role="tablist" aria-label="Destacados del hotel">
                    {tabs.map((tab) => {
                      const isActive = tab.id === activeTab?.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveTabId(tab.id)}
                          className={`cursor-pointer rounded-xl px-2.5 py-2 text-left transition-colors ${
                            isActive
                              ? 'bg-white text-[#181A1B]'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span className="block text-[10px] font-bold tracking-widest opacity-70">
                            {tab.code}
                          </span>
                          <span className="block text-xs font-semibold truncate">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {activeTab && (
                    <div className="mt-3 border-t border-white/15 pt-2.5 px-1">
                      <p className="text-xs font-semibold text-[#C8A97E]">{activeTab.title}</p>
                      <p className="mt-0.5 text-xs leading-snug text-white/85">
                        {activeTab.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
