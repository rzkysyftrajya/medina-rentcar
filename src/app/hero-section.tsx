"use client";

import { useImageLightbox } from "@/components/image-lightbox";
import { Button } from "@/components/ui/button";
import { WhatsAppModal } from "@/components/whatsapp-modal";
import { ArrowRight, Gift, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const heroImage = "/armada/Alphard.webp";

export function HeroSection() {
  const { openLightbox } = useImageLightbox();
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const whatsappMessage =
    "Halo Medina Rentcar, saya tertarik untuk menyewa mobil saat liburan Natal dan Tahun Baru.";

  return (
    <section className="holiday-hero relative overflow-hidden">
      <div className="holiday-hero-glow" aria-hidden="true" />
      <div className="section-shell relative grid min-h-[680px] items-center gap-10 py-14 md:py-20 lg:grid-cols-[1fr_0.95fr]">
        <div className="relative z-10 max-w-2xl animate-fade-in-right">
          <span className="holiday-eyebrow">
            <Sparkles className="h-4 w-4" /> Musim liburan di Medan
          </span>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-amber-200">
            Medina Rentcar · Natal & Tahun Baru
          </p>
          <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-[-0.055em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Rayakan liburan, biar perjalanan kami yang urus.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75 md:text-lg">
            Nikmati perjalanan Natal dan Tahun Baru dengan pilihan armada nyaman
            untuk keluarga, rombongan, wisata, maupun perjalanan antar kota.
            Hubungi kami untuk menanyakan ketersediaan dan harga terbaru.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              onClick={() => setIsWhatsAppModalOpen(true)}
              className="rounded-full bg-amber-400 px-6 py-6 text-base font-bold text-emerald-950 shadow-lg shadow-amber-950/30 hover:bg-amber-300"
            >
              <Gift className="mr-2 h-5 w-5" /> Tanya ketersediaan
            </Button>
            <Button
              asChild
              variant="secondary"
              className="rounded-full border border-white/20 bg-white/10 px-6 py-6 text-base font-semibold text-white hover:bg-white/15"
            >
              <Link href="/armada">
                Lihat Armada <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/75">
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Medan & Kualanamu</span>
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Lepas kunci & dengan sopir</span>
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Harga dikonfirmasi via WhatsApp</span>
          </div>
        </div>

        <div className="relative z-10 animate-fade-in-left">
          <div className="holiday-photo-frame">
            <div
              className="relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-[24px] bg-emerald-950/70"
              onClick={() => openLightbox(heroImage)}
            >
              <Image
                src={heroImage}
                alt="Toyota Alphard dari armada Medina Rentcar"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="holiday-photo-caption">
              <span className="text-sm font-semibold text-white">Teman perjalanan musim liburan</span>
              <span className="text-xs text-white/65">Tanyakan armada dan tarif terkini</span>
            </div>
          </div>
          <span className="holiday-hero-sparkle holiday-hero-sparkle-one" aria-hidden="true">✦</span>
          <span className="holiday-hero-sparkle holiday-hero-sparkle-two" aria-hidden="true">✧</span>
        </div>
      </div>

      <WhatsAppModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        message={whatsappMessage}
        phoneNumber="6282277757234"
      />
    </section>
  );
}
