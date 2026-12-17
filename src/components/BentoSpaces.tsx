import { useHotelData } from '../context/HotelDataContext';

export function BentoSpaces() {
  const { cms } = useHotelData();
  const cards = cms.bento_cards;

  return (
    <section className="py-10 sm:py-12 bg-[#FAF8F5]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A97E]">
              {cms.bento_eyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#181A1B] sm:text-4xl">
              {cms.bento_title}
            </h2>
          </div>
        </div>

        {/* Compact 3-Column Single Row */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {cards.slice(0, 3).map((card) => (
            <article
              key={card.id}
              className="group overflow-hidden rounded-[18px] border border-[#EAE5DC] bg-white flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A97E]">
                  {card.eyebrow}
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium text-[#181A1B]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5C6266]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
