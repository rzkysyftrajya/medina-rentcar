import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, CarFront, MapPinned, MessageCircle, ShieldCheck } from "lucide-react";

const pathways = [
  {
    title: "Untuk perjalanan keluarga",
    text: "Mulai dari kebutuhan penumpang dan ruang kabin, lalu lihat armada yang paling relevan.",
    href: "/armada?q=Innova",
    icon: <CarFront className="h-5 w-5" />,
    label: "Lihat armada",
  },
  {
    title: "Untuk wisata & luar kota",
    text: "Ceritakan rute dan jumlah peserta agar pilihan kendaraan dapat disesuaikan dengan perjalanan Anda.",
    href: "/layanan",
    icon: <MapPinned className="h-5 w-5" />,
    label: "Lihat layanan",
  },
  {
    title: "Untuk kebutuhan kantor",
    text: "Gunakan kanal kontak untuk membahas jadwal, tujuan, dan kebutuhan kendaraan secara langsung.",
    href: "/kontak",
    icon: <BriefcaseBusiness className="h-5 w-5" />,
    label: "Mulai konsultasi",
  },
];

export function HomePathways() {
  return (
    <section className="bg-card/30 py-20 md:py-28">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div className="max-w-xl">
            <span className="section-label">Mulai dari kebutuhan Anda</span>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.05em] md:text-5xl">Cari arah perjalanan, bukan sekadar mobil.</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
              Pilih konteks perjalanan yang paling dekat dengan rencana Anda. Dari sana, Anda bisa melihat layanan, armada, atau kontak yang tepat.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {pathways.map((pathway) => (
              <Link key={pathway.title} href={pathway.href} className="surface-panel group flex h-full flex-col p-5 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  {pathway.icon}
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.04em]">{pathway.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{pathway.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {pathway.label}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const bookingSteps = [
  { number: "01", title: "Ceritakan rencana", text: "Sampaikan tanggal, tujuan, jumlah penumpang, dan kebutuhan perjalanan Anda." },
  { number: "02", title: "Pilih kendaraan", text: "Kami bantu mengarahkan Anda ke armada atau layanan yang paling sesuai." },
  { number: "03", title: "Konfirmasi detail", text: "Lanjutkan koordinasi jadwal dan kebutuhan serah terima melalui kanal kontak." },
];

export function HomeBookingGuide() {
  return (
    <section className="py-20 md:py-28">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <span className="section-label">Cara mulai booking</span>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.05em] md:text-5xl">Satu percakapan untuk menyusun perjalanan.</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
              Mulai dengan kebutuhan yang Anda punya. Tim Medina dapat membantu mengarahkan pembicaraan ke pilihan kendaraan dan layanan yang relevan.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/kontak" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                <MessageCircle className="h-4 w-4" /> Hubungi Medina
              </Link>
              <a href="https://pt.vickyrentcarnusantara.com/medan" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary">
                <ShieldCheck className="h-4 w-4" /> Profil PT Vicky <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {bookingSteps.map((step) => (
              <div key={step.number} className="surface-panel p-6">
                <span className="text-sm font-bold tracking-[0.18em] text-primary">{step.number}</span>
                <h3 className="mt-6 text-xl font-bold tracking-[-0.04em]">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}