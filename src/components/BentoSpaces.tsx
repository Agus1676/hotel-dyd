import { useHotelData } from '../context/HotelDataContext';

export function BentoSpaces() {
  const { cms } = useHotelData();
  const cards = cms.bento_cards;

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A97E]">
            {cms.bento_eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#181A1B] sm:text-4xl">
            {cms.bento_title}
          </h2>
        </div>

        {/* Asymmetric 3-Card Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
          {cards[0] && (
            <article className="group overflow-hidden rounded-[20px] border border-[#EAE5DC] bg-white md:col-span-7 md:row-span-2 flex flex-col">
              <div className="aspect-[16/10] md:aspect-auto md:flex-1 md:min-h-[300px] w-full overflow-hidden">
                <img
                  src={cards[0].image}
                  alt={cards[0].title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A97E]">
                  {cards[0].eyebrow}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#181A1B]">
                  {cards[0].title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C6266]">
                  {cards[0].description}
                </p>
              </div>
            </article>
          )}

          {cards.slice(1, 3).map((card) => (
            <article
              key={card.id}
              className="group overflow-hidden rounded-[20px] border border-[#EAE5DC] bg-white md:col-span-5 flex flex-col justify-between"
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 sm:p-6">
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
