import { Button } from "./ui/button";
import { ArrowRight, CalendarDays, CarFront, MapPinned, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useImageLightbox } from "./image-lightbox";

const highlightItems = [
  { title: "Travel kota & keluarga", text: "Perjalanan harian dengan mobil yang nyaman untuk kebutuhan keluarga dan bisnis.", icon: <CarFront className="h-5 w-5 text-primary" /> },
  { title: "Wisata Medan & Sumut", text: "Rute menuju Berastagi, Danau Toba, Parapat, Samosir, dan titik destinasi populer di sekitar Medan.", icon: <MapPinned className="h-5 w-5 text-primary" /> },
  { title: "Perjalanan grup", text: "Unit yang cocok untuk rombongan, keluarga besar, hingga kebutuhan acara tertentu.", icon: <Users className="h-5 w-5 text-primary" /> },
  { title: "Kebutuhan khusus", text: "Dukungan untuk perjalanan acara, kebutuhan kantor, serta jadwal yang lebih terencana.", icon: <CalendarDays className="h-5 w-5 text-primary" /> },
];

export function ServiceHighlights() {
  const { openLightbox } = useImageLightbox();
  const serviceImage = "/layanan.webp";

  return (
    <section className="relative py-20 md:py-28">
      <div className="section-shell">
        <div className="grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="surface-panel overflow-hidden p-3 md:p-4" onClick={() => openLightbox(serviceImage)}>
            <div className="relative overflow-hidden rounded-[22px]">
              <Image src={serviceImage} alt="Pelayanan Medina Rentcar" width={900} height={760} className="h-auto w-full object-contain" />
            </div>
          </div>

          <div>
            <span className="section-label">Layanan sesuai kebutuhan</span>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.05em] md:text-5xl">Perjalanan Anda, dibantu dengan kendaraan yang sesuai.</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
              Setiap kebutuhan perjalanan punya pendekatan yang berbeda. Kami menyusun armada dan layanan agar lebih mudah dipilih menurut tujuan, jumlah penumpang, dan jenis aktivitas.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlightItems.map((item) => (
                <div key={item.title} className="surface-panel p-4 md:p-5">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">{item.icon}</div>
                  <h3 className="text-xl font-bold tracking-[-0.04em]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button asChild className="rounded-full bg-primary text-primary-foreground px-6 py-6 font-semibold">
                <Link href="/layanan">
                  Lihat semua layanan <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
