"use client";

import { ArrowRight, MapPin, ShieldCheck, Users } from "lucide-react";
import Image from "next/image";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/utils";
import { useImageLightbox } from "@/components/image-lightbox";

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Tentang Medina Rentcar",
  description:
    "Profil lokal Medina Rentcar Medan sebagai bagian dari PT VICKY RENTAL NUSANTARA dengan fokus pada mobil sewa untuk perjalanan Medan dan sekitarnya.",
  url: "https://Medinasewamobilmedankulanamu.com/tentang",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://Medinasewamobilmedankulanamu.com/tentang",
  },
};

const officeLocation =
  "Jl. Sempurna Gg. Mawar No.12 dusun II, sambirejo timur, Kec. Medan Tembung, Kabupaten Deli Serdang, Sumatera Utara 20371";
const mapsEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.9722494114576!2d98.77453057381395!3d3.5938370502605745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x303137a8ded38db1%3A0x698e30b68ac357e5!2sPT.VICKY%20RENTAL%20NUSANTARA!5e0!3m2!1sid!2sid!4v1754893376483!5m2!1sid!2sid`;

const values = [
  {
    icon: <Users className="h-5 w-5 text-primary" />,
    title: "Kebutuhan perjalanan yang beragam",
    description: "Kami merancang layanan untuk kebutuhan keluarga, perjalanan bisnis, wisata, hingga kebutuhan acara khusus di Medan.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5 text-primary" />,
    title: "Standar operasional yang jelas",
    description: "Dari koordinasi awal hingga serah terima mobil, kami menjaga proses tetap transparan dan mudah dipahami.",
  },
  {
    icon: <MapPin className="h-5 w-5 text-primary" />,
    title: "Terhubung dengan Medan & sekitarnya",
    description: "Kantor kami berlokasi di Medan Tembung dan siap melayani kebutuhan di sekitar Medan dan Sumatera Utara.",
  },
];

export default function TentangPage() {
  const { openLightbox } = useImageLightbox();
  const heroImage = "/tittle-bg.webp";
  const storyImage1 = "/tentang.webp";
  const storyImage2 = "/medina.webp";

  return (
    <>
      <Script
        id="about-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />

      <div className="bg-background text-foreground">
        <section className="section-shell py-16 md:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="section-label">Medina Rentcar Medan</span>
              <h1 className="mt-5 text-4xl font-black tracking-[-0.06em] md:text-6xl">Profil bisnis kami yang berakar di Medan.</h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
                Medina Rentcar adalah bagian dari PT VICKY RENTAL NUSANTARA, dengan fokus pada kendaraan sewa yang siap mendukung perjalanan bisnis, keluarga, wisata, dan kebutuhan acara di Medan serta sekitarnya.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button type="button" onClick={() => openWhatsApp("Halo Medina Rentcar, saya ingin bertanya mengenai layanan.")} className="rounded-full bg-primary px-6 py-6 font-semibold text-primary-foreground">
                  Hubungi kami
                </Button>
                <Button asChild variant="secondary" className="rounded-full border border-border bg-background px-6 py-6 font-semibold">
                  <a href="/kontak">Lihat kontak</a>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="surface-panel overflow-hidden p-3 md:p-4">
                <div className="relative overflow-hidden rounded-[26px]">
                  <Image src={heroImage} alt="Medina Rentcar Medan" width={1200} height={900} className="h-[420px] w-full object-cover md:h-[560px]" onClick={() => openLightbox(heroImage)} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="section-shell grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div className="relative h-[420px] md:h-[520px]">
              <Image src={storyImage1} alt="Kendaraan Medina Rentcar" width={900} height={650} className="absolute left-0 top-0 h-[64%] w-[68%] rounded-[26px] border border-border/80 object-cover shadow-[0_24px_70px_-35px_rgba(15,23,42,0.55)]" onClick={() => openLightbox(storyImage1)} />
              <Image src={storyImage2} alt="Tim Medin Rentcar" width={700} height={900} className="absolute bottom-0 right-0 h-[68%] w-[52%] rounded-[26px] border border-border/80 object-cover shadow-[0_24px_70px_-35px_rgba(15,23,42,0.6)]" onClick={() => openLightbox(storyImage2)} />
            </div>

            <div>
              <span className="section-label">Cerita kami</span>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.05em] md:text-5xl">Transportasi lokal yang lebih dekat dengan kebutuhan Anda.</h2>
              <div className="mt-6 space-y-5 text-base leading-7 text-muted-foreground md:text-lg">
                <p>
                  Medina Rentcar didirikan sebagai penyedia jasa sewa mobil yang memahami kebutuhan mobilitas di Medan. Kami membantu pelanggan yang membutuhkan kendaraan untuk perjalanan keluarga, bisnis, wisata, dan kegiatan spesial tanpa membuat prosesnya terasa rumit.
                </p>
                <p>
                  Sebagai bagian dari PT VICKY RENTAL NUSANTARA, kami berkomitmen untuk menjaga standar layanan yang praktis, teratur, dan mudah diakses oleh masyarakat Medan serta pengunjung yang datang ke kota ini.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-card/30 py-16 md:py-24">
          <div className="section-shell">
            <div className="mb-10 max-w-2xl">
              <span className="section-label">Apa yang kami fokuskan</span>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.05em] md:text-5xl">Bisnis lokal yang mengutamakan kenyamanan dan kejelasan.</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {values.map((value) => (
                <div key={value.title} className="surface-panel p-6 md:p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">{value.icon}</div>
                  <h3 className="text-xl font-bold tracking-[-0.04em]">{value.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="overflow-hidden rounded-[28px] border border-border/80">
              <iframe src={mapsEmbedUrl} width="100%" height="440" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>

            <div>
              <span className="section-label">Lokasi</span>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.05em] md:text-5xl">Kantor pusat kami di Medan.</h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">{officeLocation}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="rounded-full bg-primary px-6 py-6 font-semibold text-primary-foreground">
                  <a href="https://maps.app.goo.gl/hs6YVJcmubyxizxi8" target="_blank" rel="noopener noreferrer">Buka lokasi</a>
                </Button>
                <Button asChild variant="secondary" className="rounded-full border border-border bg-background px-6 py-6 font-semibold">
                  <a href="/kontak">Kontak langsung</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
