import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";

const travelStories = [
  {
    image: "/galeri/destinasi-wisata/wisata2.webp",
    alt: "Momen keluarga di Samosir",
    eyebrow: "Samosir",
    title: "Keseruan perjalanan keluarga di Samosir",
    text: "Rute santai untuk momen bersama, dari Medan menuju destinasi favorit keluarga.",
  },
  {
    image: "/galeri/destinasi-wisata/wisata1.webp",
    alt: "Momen hangat keluarga saat berlibur di Berastagi",
    eyebrow: "Berastagi",
    title: "Momen hangat keluarga berlibur di Berastagi",
    text: "Nikmati tawa dan kebersamaan keluarga di tengah udara sejuk Berastagi, untuk kenangan liburan yang tak terlupakan.",
  },
  {
    image: "/galeri/pelanggan/pelanggan18.webp",
    alt: "Pelanggan menerima mobil rental",
    eyebrow: "Penerimaan mobil",
    title: "Senyum pelanggan saat menerima mobil",
    text: "Serah terima yang praktis dan nyaman, siap mengawali perjalanan Anda dari Medan.",
  },
];

export function HomeTravelStories() {
  return (
    <section className="bg-card/30 py-20 md:py-28">
      <div className="section-shell">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="section-label">Inspirasi perjalanan</span>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.05em] md:text-5xl">Mulai dari tempat yang ingin Anda datangi.</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">Destinasi dan momen pelanggan membantu Anda membayangkan kebutuhan perjalanan sebelum memilih kendaraan.</p>
          </div>
          <Link href="/galeri" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Lihat semua galeri <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {travelStories.map((story) => (
            <article key={story.title} className="group overflow-hidden rounded-[24px] border border-border/70 bg-card/70 shadow-[0_22px_60px_-38px_rgba(15,23,42,0.5)]">
              <div className="relative aspect-[16/9] overflow-hidden bg-muted/30">
                <Image src={story.image} alt={story.alt} fill className="object-contain transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
              <div className="p-4 md:p-5">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary"><MapPinned className="h-3.5 w-3.5" /> {story.eyebrow}</span>
                <h3 className="mt-3 text-lg font-bold tracking-[-0.04em]">{story.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{story.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/layanan" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Sesuaikan dengan layanan <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/kontak" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold hover:border-primary/50 hover:text-primary">Ceritakan rencana Anda</Link>
        </div>
      </div>
    </section>
  );
}