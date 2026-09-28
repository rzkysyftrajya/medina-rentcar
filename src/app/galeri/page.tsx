"use client";

import Image from "next/image";
import Script from "next/script";
import { useImageLightbox } from "@/components/image-lightbox";

const galleryData = {
  armada: [
    { src: "/galeri/armada/armada1.webp", alt: "Interior mewah Toyota Alphard", hint: "alphard interior vip", size: "lg" },
    { src: "/galeri/armada/armada2.webp", alt: "Eksterior Mitsubishi Pajero Sport", hint: "pajero sport exterior", size: "sm" },
    { src: "/galeri/armada/armada3.webp", alt: "Dashboard Toyota Innova Zenix", hint: "innova zenix dashboard", size: "sm" },
    { src: "/galeri/armada/armada5.webp", alt: "Toyota Fortuner SUV", hint: "fortuner suv", size: "lg" },
    { src: "/galeri/armada/armada9.webp", alt: "Deretan armada siap disewa", hint: "car fleet ready", size: "sm" },
    { src: "/galeri/armada/armada19.webp", alt: "Mobil pernikahan elegan", hint: "wedding car decorated", size: "sm" },
  ],
  pelanggan: [
    { src: "/galeri/pelanggan/pelanggan7.webp", alt: "Perjalanan bisnis dengan Toyota Innova", hint: "business trip innova", size: "lg" },
    { src: "/galeri/pelanggan/pelanggan4.webp", alt: "Klien korporat di bandara", hint: "corporate client airport", size: "sm" },
    { src: "/galeri/pelanggan/pelanggan6.webp", alt: "Pelanggan menerima kunci mobil", hint: "customer smiling key", size: "sm" },
    { src: "/galeri/pelanggan/pelanggan10.webp", alt: "Tim event organizer", hint: "event organizer car", size: "sm" },
    { src: "/galeri/pelanggan/pelanggan11.webp", alt: "Pelanggan VIP dengan Alphard", hint: "vip client alphard", size: "lg" },
    { src: "/galeri/pelanggan/pelanggan18.webp", alt: "Momen pernikahan dengan mobil mewah", hint: "wedding moment luxurycar", size: "sm" },
  ],
  destinasi: [
    { src: "/galeri/destinasi-wisata/wisata1.webp", alt: "Perjalanan menuju Danau Toba", hint: "lake toba car", size: "lg" },
    { src: "/galeri/destinasi-wisata/wisata2.webp", alt: "Mobil di dataran tinggi Berastagi", hint: "berastagi highlands", size: "sm" },
    { src: "/galeri/destinasi-wisata/wisata3.webp", alt: "Istana Maimun", hint: "maimun palace car", size: "sm" },
    { src: "/galeri/destinasi-wisata/wisata5.webp", alt: "Fortuner di perkebunan teh", hint: "fortuner tea plantation", size: "lg" },
    { src: "/galeri/destinasi-wisata/wisata9.webp", alt: "Air Terjun Sipiso-piso", hint: "sipiso piso waterfall", size: "sm" },
    { src: "/galeri/destinasi-wisata/wisata17.webp", alt: "Penjemputan bandara Kualanamu", hint: "kualanamu airport", size: "sm" },
  ],
};

const galleryCategories = [
  { title: "Armada kami", data: galleryData.armada, delay: "200ms" },
  { title: "Momen pelanggan", data: galleryData.pelanggan, delay: "400ms" },
  { title: "Destinasi wisata", data: galleryData.destinasi, delay: "600ms" },
];

const galleryPageSchema = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Galeri Medina Rentcar Medan",
  description: "Pemandangan armada, pelanggan, dan destinasi di sekitar Medan yang didukung oleh layanan rental mobil Medina Rentcar.",
  url: "https://Medinasewamobilmedankulanamu.com/galeri",
};

export default function GalleryPage() {
  const { openLightbox } = useImageLightbox();

  return (
    <>
      <Script
        id="gallery-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryPageSchema) }}
      />

      <div className="bg-background text-foreground">
        <section className="section-shell py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-label">Galeri</span>
            <h1 className="mt-5 text-4xl font-black tracking-[-0.06em] md:text-6xl">Pemandangan perjalanan yang lebih dekat dengan realita Medan.</h1>
            <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">Koleksi visual dari armada, perjalanan pelanggan, dan destinasi yang sering menjadi bagian dari kebutuhan mobilitas di Sumatera Utara.</p>
          </div>
        </section>

        <div className="section-shell pb-16 md:pb-24">
          <div className="space-y-16">
            {galleryCategories.map((category) => (
              <section key={category.title} className="animate-fade-in-up" style={{ animationDelay: category.delay }}>
                <div className="mb-6 flex items-end justify-between gap-4">
                  <h2 className="text-3xl font-bold tracking-[-0.05em] md:text-4xl">{category.title}</h2>
                </div>

                <div className="grid auto-rows-[180px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {category.data.map((image, index) => (
                    <div
                      key={`${category.title}-${index}`}
                      className={
                        image.size === "lg"
                          ? "relative overflow-hidden rounded-[28px] border border-border/80 sm:col-span-2 lg:col-span-2"
                          : "relative overflow-hidden rounded-[28px] border border-border/80"
                      }
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="cursor-pointer object-contain bg-muted/30 transition-transform duration-500 hover:scale-105"
                        onClick={() => openLightbox(image.src)}
                        data-ai-hint={image.hint}
                      />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
