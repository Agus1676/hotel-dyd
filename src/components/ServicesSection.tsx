import { Car, Clock, Coffee, MapPin, Sparkles, Wifi } from 'lucide-react';
import { useHotelData } from '../context/HotelDataContext';
import type { ServiceCmsItem } from '../types/hotel';

function ServiceIcon({ icon }: { icon: ServiceCmsItem['icon'] }) {
  const props = { size: 20, strokeWidth: 1.5, className: 'text-[#C8A97E]', 'aria-hidden': true as const };
  switch (icon) {
    case 'coffee':
      return <Coffee {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'wifi':
      return <Wifi {...props} />;
    case 'map':
      return <MapPin {...props} />;
    case 'car':
      return <Car {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
  }
}

export function ServicesSection() {
  const { cms } = useHotelData();

  return (
    <section id="servicios" className="scroll-mt-16 border-t border-[#EAE5DC] bg-[#FAF8F5] py-14 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A97E]">
            {cms.services_eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#181A1B] sm:text-4xl">
            {cms.services_title}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cms.services_list.map((service) => (
            <article
              key={service.id}
              className="rounded-2xl border border-[#EAE5DC] bg-white p-6"
            >
              <ServiceIcon icon={service.icon} />
              <h3 className="mt-4 text-base font-semibold text-[#181A1B]">{service.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C6266]">{service.description}</p>
            </article>
          ))}
        </div>

        {cms.booking_policies && (
          <div className="mt-8 rounded-2xl border border-[#EAE5DC] bg-white px-5 py-4 text-xs sm:text-sm text-[#5C6266]">
            <strong className="font-semibold text-[#181A1B]">Políticas de estadía: </strong>
            {cms.booking_policies}
          </div>
        )}
      </div>
    </section>
  );
}
