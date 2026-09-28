"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPinned, Sparkles } from "lucide-react";
import { openWhatsApp } from "@/lib/utils";

export function HeroSection() {
  const whatsappMessage = "Halo Medina Rentcar, saya tertarik untuk menyewa mobil.";

  return (
    <section className="relative overflow-hidden bg-[#101314] text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,200,92,0.22),_transparent_26%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101314] via-[#101314]/92 to-[#101314]/20" />
      </div>

      <div className="section-shell relative grid min-h-[760px] items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="relative z-10 max-w-xl">
          <span className="section-label border-primary/50 bg-primary/15 text-primary">Medina Rentcar Medan</span>
          <h1 className="mt-5 text-5xl font-black tracking-[-0.06em] md:text-6xl lg:text-7xl">
            Mobil untuk perjalanan yang jelas dan nyaman.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/70 md:text-lg">
            Armada yang siap mendukung kebutuhan keluarga, bisnis, wisata, hingga perjalanan antar kota dari Medan menuju destinasi di Sumatera Utara.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              onClick={() => openWhatsApp(whatsappMessage)}
              className="rounded-full bg-primary px-6 py-6 text-base font-semibold text-primary-foreground shadow-[0_22px_35px_-15px_rgba(210,150,20,0.9)] hover:bg-primary/90"
            >
              Tanya Armada
            </Button>
            <Button asChild variant="secondary" className="rounded-full border border-white/15 bg-white/5 px-6 py-6 text-base font-semibold text-white hover:bg-white/10">
              <Link href="/armada">
                Lihat Armada <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-sm text-white/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
              <MapPinned className="h-4 w-4 text-primary" /> Medan & Kualanamu
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
              <Sparkles className="h-4 w-4 text-primary" /> Wisata & perjalanan keluarga
            </span>
          </div>
        </div>

        <div className="relative z-10">
          <div className="surface-panel relative overflow-hidden border-white/10 bg-white/5 p-3 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.75)]">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent" />
            <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-black/20">
              <Image
                src="/hero-section.webp"
                alt="Armada Medina Rentcar di Medan"
                width={1200}
                height={900}
                priority
                className="h-[520px] w-full object-cover md:h-[640px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
