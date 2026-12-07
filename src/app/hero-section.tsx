"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GradientText } from "@/components/ui/gradient-text";
import { WhatsAppModal } from "@/components/whatsapp-modal";

export function HeroSection() {
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const whatsappMessage = "Halo Medina Rentcar, saya tertarik untuk menyewa mobil.";

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="relative isolate">
        <Image
          src="/tittle-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#10251d]/95 via-[#10251d]/85 to-[#10251d]/55" />
        <div className="section-shell py-20 text-center md:py-28">
          <GradientText
            className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
            colors={["#fff8e9", "#e7c56e", "#fff8e9"]}
            animationSpeed={7}
          >
            MEDINA RENTCAR <span className="text-[#e7c56e]">MEDAN</span>
          </GradientText>
          <p className="mt-4 text-sm font-semibold tracking-[0.18em] text-white/85 sm:text-base">
            GROUP PT VICKY RENTAL NUSANTARA
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/80 md:text-lg">
            Perjalanan Anda di Medan layak mendapatkan yang terbaik. Nikmati
            kenyamanan, kemewahan, dan keandalan bersama pilihan armada Medina
            Rentcar untuk keluarga, bisnis, wisata, dan perjalanan antar kota.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="rounded-full bg-[#e7c56e] font-bold text-[#173c2c] hover:bg-[#f1d88e]"
              onClick={() => setIsWhatsAppModalOpen(true)}
            >
              Booking via WA
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/60 bg-white/10 font-bold text-white hover:bg-white/20 hover:text-white"
            >
              <Link href="/armada">
                Lihat Armada <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-[#9e2836] via-[#e6c369] to-[#236f4a]" />
      <WhatsAppModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        message={whatsappMessage}
        phoneNumber="6282277757234"
      />
    </section>
  );
}
