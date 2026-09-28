"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import {
  Fuel,
  Calendar,
  Users,
  GitCommitHorizontal,
  CheckCircle2,
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { FeaturedFleet } from "@/components/featured-fleet";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useImageLightbox } from "@/components/image-lightbox";
import { WhatsAppModal } from "./whatsapp-modal";

export function CarDetailClient({ car }: { car: any }) {
  const [activeImage, setActiveImage] = useState(0);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const { openLightbox } = useImageLightbox();

  if (!car) {
    return null;
  }

  const galleryImages = [
    { src: car.image, alt: `Tampilan eksterior ${car.name}`, label: "Eksterior" },
    { src: car.gallery?.interior || car.image, alt: `Tampilan interior ${car.name}`, label: "Interior" },
    { src: car.gallery?.front || car.image, alt: `Tampilan depan ${car.name}`, label: "Depan" },
    { src: car.gallery?.back || car.image, alt: `Tampilan belakang ${car.name}`, label: "Belakang" },
  ];

  const whatsappMessage = `Halo Medina Rentcar, saya tertarik untuk menyewa mobil ${car.name}.`;

  return (
    <div className="bg-background text-foreground">
      <div className="section-shell pt-10 pb-12 md:pt-14">
        <div className="mb-6">
          <Button asChild variant="ghost" className="-ml-2 rounded-full px-3 text-sm font-medium">
            <Link href="/armada">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali ke Armada
            </Link>
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative aspect-[16/11] overflow-hidden rounded-[28px] border border-border/80 bg-muted shadow-[0_24px_70px_-32px_rgba(15,23,42,0.4)]"
              >
                <Image
                  src={galleryImages[activeImage].src}
                  alt={galleryImages[activeImage].alt}
                  fill
                  className="cursor-pointer object-cover transition-transform duration-300 hover:scale-105"
                  onClick={() => openLightbox(galleryImages[activeImage].src)}
                  priority
                  data-ai-hint={car.hint}
                />
              </motion.div>
            </AnimatePresence>

            <div className="grid grid-cols-4 gap-3">
              {galleryImages.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl border transition-all duration-200 ${
                    activeImage === index ? "border-primary ring-2 ring-primary/20" : "border-border/80 opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image src={image.src} alt={image.label} fill className="object-cover" onClick={() => openLightbox(image.src)} data-ai-hint={car.hint} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute left-2 bottom-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">{image.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Card className="surface-panel p-6 md:p-7">
              <span className="section-label">{car.type}</span>
              <h1 className="mt-4 text-4xl font-black tracking-[-0.05em] md:text-5xl">{car.name}</h1>
              <p className="mt-4 text-base leading-7 text-muted-foreground">{car.description}</p>

              <div className="mt-6 grid gap-3 text-sm text-foreground sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl bg-secondary px-3 py-3">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>{car.year}</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-secondary px-3 py-3">
                  <Fuel className="h-4 w-4 text-primary" />
                  <span>{car.fuel}</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-secondary px-3 py-3">
                  <Users className="h-4 w-4 text-primary" />
                  <span>{car.capacity} Orang</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-secondary px-3 py-3">
                  <GitCommitHorizontal className="h-4 w-4 text-primary" />
                  <span>{car.transmission}</span>
                </div>
              </div>

              <div className="mt-8 rounded-[22px] border border-primary/20 bg-primary/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Konsultasi cepat</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Tanyakan ketersediaan, rute, dan kebutuhan perjalanan Anda untuk mobil ini.</p>
              </div>

              <Button
                type="button"
                onClick={() => setIsWhatsAppModalOpen(true)}
                className="mt-8 w-full rounded-full bg-primary px-6 py-6 text-base font-semibold text-primary-foreground shadow-[0_20px_35px_-18px_rgba(203,141,37,0.9)]"
              >
                Tanya ketersediaan <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </Card>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <div className="surface-panel p-6 md:p-8">
            <h2 className="text-3xl font-bold tracking-[-0.05em]">Keunggulan utama</h2>
            <ul className="mt-6 space-y-4">
              {(car.advantages || []).map((adv: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-base leading-7 text-muted-foreground">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-panel p-6 md:p-8">
            <h2 className="text-3xl font-bold tracking-[-0.05em]">Spesifikasi kendaraan</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-secondary p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Tahun</p>
                <p className="mt-2 text-lg font-bold">{car.year}</p>
              </div>
              <div className="rounded-2xl bg-secondary p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Bahan bakar</p>
                <p className="mt-2 text-lg font-bold">{car.fuel}</p>
              </div>
              <div className="rounded-2xl bg-secondary p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Kapasitas</p>
                <p className="mt-2 text-lg font-bold">{car.capacity} orang</p>
              </div>
              <div className="rounded-2xl bg-secondary p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Transmisi</p>
                <p className="mt-2 text-lg font-bold">{car.transmission}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pb-12 md:pb-16">
        <FeaturedFleet />
      </div>

      <WhatsAppModal isOpen={isWhatsAppModalOpen} onClose={() => setIsWhatsAppModalOpen(false)} message={whatsappMessage} phoneNumber="6282277757234" />
    </div>
  );
}
