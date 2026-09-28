import { Award, CarFront, Route, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: <CarFront className="h-6 w-6 text-primary" />,
    title: "Fleksibel untuk kebutuhan harian",
    description: "Mulai dari perjalanan keluarga, acara spesial, hingga kebutuhan bisnis dan wisata, armada kami disusun untuk menyesuaikan rencana Anda.",
  },
  {
    icon: <Route className="h-6 w-6 text-primary" />,
    title: "Tersedia untuk Medan dan sekitarnya",
    description: "Konsultasikan rute Anda, mulai dari dalam kota sampai perjalanan antar kota dan destinasi populer di Sumatera Utara.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    title: "Proses yang jelas dan mudah",
    description: "Kami fokus pada kendaraan yang siap dipakai, komunikasi yang terarah, dan pengalaman pemesanan yang tanpa ribet.",
  },
];

export function WhyUs() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label">Mengapa Medina</span>
          <h2 className="mt-5 text-4xl font-bold tracking-[-0.05em] md:text-5xl">Kendaraan yang tepat untuk perjalanan Anda.</h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            Kami menata armada, layanan, dan proses pemesanan agar lebih mudah dipilih sesuai kebutuhan pelanggan di Medan.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={feature.title} className="surface-panel p-6 md:p-7" style={{ animationDelay: `${index * 120}ms` }}>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold tracking-[-0.04em]">{feature.title}</h3>
              <p className="mt-3 text-base leading-7 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
