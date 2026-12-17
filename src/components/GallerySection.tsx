import { useHotelData } from '../context/HotelDataContext';

export function GallerySection() {
  const { cms } = useHotelData();
  const images = cms.gallery_images;

  if (images.length === 0) return null;

  return (
    <section id="galeria" className="scroll-mt-16 border-t border-[#EAE5DC] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A97E]">
              {cms.gallery_eyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#181A1B] sm:text-4xl">
              {cms.gallery_title}
            </h2>
          </div>
        </div>

        {/* Clean Single-Row Compact Gallery (3-col desktop, snap-x mobile) */}
        <div className="no-scrollbar mt-6 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0">
          {images.map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className="group snap-center shrink-0 w-[82vw] sm:w-[60vw] md:w-auto aspect-[16/10] overflow-hidden rounded-[18px] border border-[#EAE5DC] bg-[#FAF8F5]"
            >
              <img
                src={src}
                alt={`DYD Hotel Necochea - Foto ${idx + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
