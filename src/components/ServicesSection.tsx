import { ArrowRight, Building2, Car, Home, Truck } from 'lucide-react';
import { CORE_SERVICES, type ServiceItem } from '../data/logisticsData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'w-6 h-6 text-[#1b3b6f]';
  switch (name) {
    case 'home':
      return <Home className={cls} />;
    case 'building':
      return <Building2 className={cls} />;
    case 'car':
      return <Car className={cls} />;
    case 'truck':
      return <Truck className={cls} />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#1b3b6f] bg-[#1b3b6f]/10 px-3 py-1 rounded-full mb-3">
            Our Core Services
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0f1f38] tracking-tight">
            Reliable Relocation &amp; Commercial Freight Under One Roof
          </h2>
          <p className="mt-2.5 text-[#64748b] text-sm sm:text-base">
            Whether you are moving a 1 BHK apartment within the city or dispatching a 32ft container across states, we assign dedicated crews and closed-body vehicles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CORE_SERVICES.map((service) => (
            <div
              key={service.id}
              className="group bg-white border border-[#e2e8f0] border-t-2 border-t-transparent hover:border-t-[#f97316] rounded-[10px] p-6 flex flex-col justify-between shadow-[0_2px_10px_rgba(15,31,56,0.04)] hover:shadow-[0_12px_24px_rgba(15,31,56,0.08)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#f8fafc] group-hover:bg-[#1b3b6f]/5 border border-[#e2e8f0] flex items-center justify-center mb-4 transition-colors">
                  <ServiceIcon name={service.iconName} />
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {service.badges.map((badge) => (
                    <span
                      key={badge}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#1b3b6f]/8 text-[#1b3b6f]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <h3 className="font-heading text-lg font-bold text-[#0f1f38] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[#64748b] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#f97316] hover:text-[#ea580c] transition-colors cursor-pointer"
              >
                <span>Check Rate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
