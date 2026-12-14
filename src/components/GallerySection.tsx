import { useHotelData } from '../context/HotelDataContext';

export function GallerySection() {
  const { cms } = useHotelData();
  const images = cms.gallery_images;

  if (images.length === 0) return null;

  return (
    <section id="galeria" className="scroll-mt-16 border-t border-[#EAE5DC] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A97E]">
            {cms.gallery_eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#181A1B] sm:text-4xl">
            {cms.gallery_title}
          </h2>
        </div>

        <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible sm:pb-0">
          {images.map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className={`group snap-center shrink-0 w-[80vw] sm:w-auto overflow-hidden rounded-[20px] border border-[#EAE5DC] bg-[#FAF8F5] ${
                idx === 0 ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
              }`}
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
