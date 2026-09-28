import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";

export function HomeChauffeurMoments() {
  return (
    <section className="py-20 md:py-28">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-muted/30">
          <Image
            src="/galeri/pelanggan/pelanggan10.webp"
            alt="Tamu menikmati perjalanan dengan layanan mobil dan sopir Medina Rentcar"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>

        <div className="max-w-xl">
          <span className="section-label">Momen perjalanan bersama sopir</span>
          <h2 className="mt-5 text-3xl font-bold md:text-4xl">
            Jelajahi Medan lebih nyaman dengan mobil dan sopir.
          </h2>
          <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">
            Untuk tamu domestik maupun mancanegara, layanan mobil dengan sopir
            membuat perjalanan dari bandara, agenda di kota, hingga destinasi
            sekitar Medan terasa lebih praktis dan nyaman. Sampaikan tujuan dan
            jadwal Anda; kami bantu menyiapkan perjalanan yang sesuai.
          </p>
          <Link
            href="/layanan"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <MapPinned className="h-4 w-4" />
            Lihat layanan dengan sopir
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}