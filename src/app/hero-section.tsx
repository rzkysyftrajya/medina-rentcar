"use client";

import { useState } from "react";
import { ArrowRight, Car, MapPin } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WhatsAppModal } from "@/components/whatsapp-modal";

export function HeroSection() {
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const whatsappMessage =
    "Halo Medina Rentcar, saya tertarik untuk menyewa mobil saat liburan Natal dan Tahun Baru.";

  return (
    <section className="holiday-home-hero relative overflow-hidden">
      <div className="holiday-home-hero-inner section-shell">
        <div className="relative z-10 max-w-3xl py-16 md:py-24">
          <span className="holiday-home-kicker">
            <span className="holiday-home-kicker-light" aria-hidden="true" />
            Natal & Tahun Baru bersama Medina Rentcar
          </span>
          <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl">
            Pulang, berlibur, dan rayakan momen bersama.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
            Perjalanan keluarga, wisata, dan antar kota terasa lebih nyaman
            dengan armada Medina Rentcar. Tanyakan pilihan kendaraan,
            ketersediaan, dan harga terbaru langsung kepada tim kami.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              onClick={() => setIsWhatsAppModalOpen(true)}
              className="rounded-full bg-[#e7c56e] px-6 py-6 font-semibold text-[#173c2c] hover:bg-[#f1d88e]"
            >
              Tanya ketersediaan
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-white/35 bg-white/5 px-6 py-6 font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/armada">
                Lihat armada <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/75">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#e7c56e]" /> Medan & Kualanamu
            </span>
            <span className="inline-flex items-center gap-2">
              <Car className="h-4 w-4 text-[#e7c56e]" /> Pilihan armada untuk keluarga dan rombongan
            </span>
          </div>
        </div>
        <div className="holiday-home-hero-sprig holiday-home-hero-sprig-one" aria-hidden="true">✦</div>
        <div className="holiday-home-hero-sprig holiday-home-hero-sprig-two" aria-hidden="true">✧</div>
      </div>
      <div className="holiday-home-hero-ground" aria-hidden="true" />
      <WhatsAppModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        message={whatsappMessage}
        phoneNumber="6282277757234"
      />
    </section>
  );
}
