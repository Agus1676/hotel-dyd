import { motion } from 'framer-motion';
import { Clock, Coffee, MapPin, Store, Wifi } from 'lucide-react';
import { hotelData } from '../data/hotelData';

export function ServicesBento() {
  const { services } = hotelData;

  return (
    <section id="servicios" className="scroll-mt-16 bg-[#FAF8F5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C85A32]">
            Servicios del hotel
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#0F2537] sm:text-4xl">
            Todo lo necesario para descansar en Necochea
          </h2>
        </div>

        {/* Asymmetric Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5"
        >
          {/* Featured Large Tile: Desayuno incluido (7 cols, 2 rows) */}
          <article className="group overflow-hidden rounded-2xl border border-[#E2DBD0] bg-[#F1ECE4] md:col-span-7 md:row-span-2 flex flex-col justify-between">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={services.breakfast.image}
                alt={services.breakfast.imageAlt}
                loading="lazy"
                width={1200}
                height={896}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C85A32]">
                <Coffee size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Incluido en tu estadía</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#0F2537]">
                {services.breakfast.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/80">
                {services.breakfast.description}
              </p>
            </div>
          </article>

          {/* Contrast Tile: Recepción 24 hs (5 cols) */}
          <article className="rounded-2xl bg-[#0F2537] p-6 sm:p-7 text-[#FAF8F5] md:col-span-5 flex flex-col justify-between">
            <Clock size={22} strokeWidth={1.6} className="text-[#C85A32]" aria-hidden="true" />
            <div className="mt-6">
              <h3 className="font-serif text-2xl font-medium text-white">
                {services.reception24.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#FAF8F5]/80">
                {services.reception24.description}
              </p>
            </div>
          </article>

          {/* Tile 3: A 3 cuadras de la playa (5 cols) */}
          <article className="rounded-2xl border border-[#E2DBD0] bg-[#FAF8F5] p-6 sm:p-7 md:col-span-5 flex flex-col justify-between">
            <MapPin size={22} strokeWidth={1.6} className="text-[#C85A32]" aria-hidden="true" />
            <div className="mt-6">
              <h3 className="font-serif text-2xl font-medium text-[#0F2537]">
                {services.beachDistance.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/75">
                {services.beachDistance.description}
              </p>
            </div>
          </article>

          {/* Bottom Asymmetric Pair: 6 cols + 6 cols */}
          <article className="rounded-2xl border border-[#E2DBD0] bg-[#F1ECE4]/75 p-6 sm:p-7 md:col-span-6 flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#C85A32] border border-[#E2DBD0]">
              <Store size={20} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-medium text-[#0F2537]">
                {services.calle83.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#0F2537]/75">
                {services.calle83.description}
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-[#E2DBD0] bg-[#FAF8F5] p-6 sm:p-7 md:col-span-6 flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1ECE4] text-[#0F2537]">
              <Wifi size={20} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-medium text-[#0F2537]">
                {services.wifi.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#0F2537]/75">
                {services.wifi.description}
              </p>
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
