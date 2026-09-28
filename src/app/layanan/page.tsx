import { ServicePackages } from "@/components/service-packages";
import Script from "next/script";
import Image from "next/image";

const services = [
  "Self-drive",
  "Dengan supir",
  "Wisata & antar kota",
  "Korporat & bulanan",
  "Pernikahan & acara",
  "Bandara & penjemputan",
];

const serviceSchema = services.map((service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": service,
  "name": service,
  "provider": {
    "@type": "Organization",
    "name": "MEDINA RENTCAR MEDAN",
  },
}));

export default function LayananPage() {
  return (
    <>
      <Script
        id="services-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <div className="bg-background text-foreground">
        <section className="section-shell py-16 md:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="order-2 lg:order-1">
              <span className="section-label">Layanan kami</span>
              <h1 className="mt-5 text-4xl font-black tracking-[-0.06em] md:text-6xl">Solusi perjalanan yang disesuaikan dengan kebutuhan Anda.</h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
                Dari perjalanan harian di Medan hingga rute wisata dan kebutuhan acara, kami menata armada dan layanan agar lebih mudah dipilih sesuai tujuan, jumlah penumpang, dan ritme perjalanan.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted-foreground">
                {services.map((item) => (
                  <span key={item} className="rounded-full border border-border/80 bg-secondary px-3 py-2">{item}</span>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="surface-panel overflow-hidden p-3 md:p-4">
                <div className="relative overflow-hidden rounded-[26px]">
                  <Image src="/layanan/dengan-supir.webp" alt="Layanan dengan supir Medina Rentcar Medan" width={1200} height={900} className="h-auto w-full object-contain" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell pb-16 md:pb-24">
          <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <ServicePackages />
          </div>
        </section>
      </div>
    </>
  );
}
