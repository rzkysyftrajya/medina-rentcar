"use client";

import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Fuel, Calendar, Users, GitCommitHorizontal, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useImageLightbox } from "./image-lightbox";
import { useState } from "react";
import { WhatsAppModal } from "./whatsapp-modal";

export function FleetCard({ car }: { car: any }) {
  const { openLightbox } = useImageLightbox();
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const whatsappMessage = `Halo Medina Rentcar, saya tertarik untuk menyewa mobil ${car.name}.`;

  return (
    <div className="group relative h-full">
      <Card className="relative flex h-full flex-col overflow-hidden border border-border/70 bg-card/90 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_80px_-28px_rgba(15,23,42,0.45)]">
        <div className="relative overflow-hidden bg-[#171b22]" onClick={() => openLightbox(car.image)}>
          <Image
            src={car.image}
            alt={car.name}
            width={800}
            height={520}
            className="h-64 w-full object-contain transition-transform duration-500 group-hover:scale-105 md:h-72"
            data-ai-hint={car.hint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1118]/75 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
            {car.type}
          </span>
        </div>

        <CardContent className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h3 className="text-2xl font-bold tracking-[-0.04em]">{car.name}</h3>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
              {car.year}
            </span>
          </div>

          <p className="mb-5 flex-1 text-sm leading-6 text-muted-foreground">{car.description}</p>

          <div className="grid grid-cols-2 gap-2.5 text-xs text-muted-foreground">
            <div className="flex items-center gap-2 rounded-xl bg-secondary px-2.5 py-2.5">
              <Calendar className="h-3.5 w-3.5 text-primary" />
              <span>{car.year}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-secondary px-2.5 py-2.5">
              <Fuel className="h-3.5 w-3.5 text-primary" />
              <span>{car.fuel}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-secondary px-2.5 py-2.5">
              <Users className="h-3.5 w-3.5 text-primary" />
              <span>{car.capacity} Orang</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-secondary px-2.5 py-2.5">
              <GitCommitHorizontal className="h-3.5 w-3.5 text-primary" />
              <span>{car.transmission}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex gap-2 border-t border-border/70 p-5">
          <Button asChild variant="outline" className="w-full rounded-full border-border bg-background font-semibold">
            <Link href={`/armada/${car.slug}`}>Lihat Detail</Link>
          </Button>
          <Button type="button" onClick={() => setIsWhatsAppModalOpen(true)} className="w-full rounded-full bg-primary text-primary-foreground font-semibold">
            Tanya <ArrowUpRight className="ml-1 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>

      <WhatsAppModal isOpen={isWhatsAppModalOpen} onClose={() => setIsWhatsAppModalOpen(false)} message={whatsappMessage} phoneNumber="6282277757234" />
    </div>
  );
}
