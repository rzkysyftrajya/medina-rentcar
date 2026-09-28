import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { carData } from "@/lib/car-data";
import { Button } from "./ui/button";
import { FleetCard } from "./fleet-card";

const featuredCarSlugs = [
  "toyota-alphard-2023",
  "mitsubishi-pajero-2023",
  "innova-zenix-2024",
  "toyota-fortuner-2023",
];

const featuredCars = carData.filter((car) => featuredCarSlugs.includes(car.slug));
const heroCar = featuredCars[0];
const supportingCars = featuredCars.slice(1);

export function FeaturedFleet() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="section-shell">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="section-label">Armada utama</span>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.05em] md:text-5xl">Pilihan kendaraan yang siap menyesuaikan perjalanan Anda.</h2>
          </div>
          <Button asChild variant="secondary" className="rounded-full border border-border bg-background/80 px-5 py-2.5 font-semibold">
            <Link href="/armada">
              Jelajahi semua armada <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="surface-panel self-start overflow-hidden p-3 md:p-4">
            <div className="overflow-hidden rounded-[24px] border border-border/80 bg-muted/40">
              <div className="grid gap-0 md:grid-cols-[1.15fr_0.85fr]">
                <div className="relative min-h-[340px] bg-[#171b22]">
                  <Image src={heroCar.image} alt={heroCar.name} fill className="object-contain" sizes="(min-width: 1024px) 55vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0d1118]/70 via-[#0d1118]/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="mb-3 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                      {heroCar.year}
                    </div>
                    <h3 className="text-3xl font-bold tracking-[-0.04em] text-white md:text-4xl">{heroCar.name}</h3>
                    <p className="mt-2 max-w-md text-sm text-white/75">{heroCar.description}</p>
                  </div>
                </div>

                <div className="flex flex-col justify-between bg-background/95 p-6">
                  <div>
                    <span className="section-label">Best fit</span>
                    <p className="mt-5 text-lg font-semibold leading-8 text-foreground">Untuk perjalanan keluarga, wisata, dan kebutuhan bisnis dengan fokus kenyamanan.</p>
                  </div>
                  <div className="mt-8 space-y-3 text-sm text-muted-foreground">
                    <div className="flex items-center justify-between rounded-2xl bg-secondary px-4 py-3">
                      <span>Kap. penumpang</span>
                      <strong className="font-semibold text-foreground">{heroCar.capacity} orang</strong>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-secondary px-4 py-3">
                      <span>Transmisi</span>
                      <strong className="font-semibold text-foreground">{heroCar.transmission}</strong>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-secondary px-4 py-3">
                      <span>BBM</span>
                      <strong className="font-semibold text-foreground">{heroCar.fuel}</strong>
                    </div>
                  </div>
                  <Button asChild className="mt-8 w-full rounded-full bg-primary text-primary-foreground font-semibold">
                    <Link href={`/armada/${heroCar.slug}`}>Lihat detail</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            {supportingCars.map((car) => (
              <FleetCard key={car.slug} car={car} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
