"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, MapPinned, PlaneTakeoff, ShieldCheck, Users } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { WhatsAppModal } from "./whatsapp-modal";

const packages = [
  {
    id: "lepasKunci",
    name: "Self-drive",
    subtitle: "Jelajah Medan sesuai ritme Anda.",
    image: "/layanan/self-drive.webp",
    details: [
      "Kebebasan menyusun jadwal perjalanan sendiri.",
      "Pilihan mobil matic atau manual dalam kondisi siap pakai.",
      "Syarat dan ketentuan berlaku untuk pengambilan kendaraan.",
      "Proses yang jelas untuk perjalanan pribadi maupun keluarga.",
    ],
    accent: "Paling fleksibel",
  },
  {
    id: "dalamKota",
    name: "Dengan supir",
    subtitle: "Nyaman untuk kebutuhan harian maupun bisnis.",
    image: "/layanan/dengan-supir.webp",
    details: [
      "Supir profesional yang familiar dengan area Medan.",
      "Cocok untuk meeting, acara, dan rute kota yang padat.",
      "Kendaraan dibersihkan dan siap digunakan sebelum penjemputan.",
      "Mudah dikoordinasikan untuk jadwal yang lebih terencana.",
    ],
    accent: "Untuk jadwal padat",
  },
  {
    id: "wisataToba",
    name: "Wisata & antar kota",
    subtitle: "Rute santai menuju destinasi favorit Sumut.",
    image: "/layanan/wisata-antar-kota.webp",
    details: [
      "Cocok untuk perjalanan ke Berastagi, Parapat, dan destinasi lain di sekitar Medan.",
      "Konsultasi rute sesuai kebutuhan perjalanan Anda.",
      "Pilihan kendaraan yang sesuai untuk keluarga atau rombongan.",
      "Dukungan perjalanan yang lebih nyaman untuk durasi lebih panjang.",
    ],
    accent: "Rute santai & menarik",
  },
  {
    id: "sewaBulanan",
    name: "Korporat & bulanan",
    subtitle: "Solusi transportasi untuk kebutuhan operasional.",
    image: "/layanan/korporat-dan-bulanan.webp",
    details: [
      "Mendukung kebutuhan mobil jangka panjang untuk perusahaan.",
      "Pilihan unit yang disesuaikan dengan skala penggunaan.",
      "Proses koordinasi yang lebih terstruktur untuk kebutuhan rutin.",
      "Bantuan unit yang sesuai dengan perjalanan kerja harian.",
    ],
    accent: "Untuk kebutuhan rutin",
  },
  {
    id: "weddingCar",
    name: "Pernikahan & acara",
    subtitle: "Momen penting dengan sentuhan yang lebih tenang.",
    image: "/layanan/pernikahan-dan-acara.webp",
    details: [
      "Unit yang cocok untuk acara spesial dan kebutuhan formal.",
      "Kendaraan yang rapi dan siap untuk perjalanan momen penting.",
      "Cocok untuk keluarga, pasangan, maupun kebutuhan acara tertentu.",
      "Dukungan dari driver yang siap menjaga jadwal dengan baik.",
    ],
    accent: "Untuk acara spesial",
  },
  {
    id: "airport",
    name: "Bandara & penjemputan",
    subtitle: "Mulai dan selesai perjalanan dengan lebih mudah.",
    image: "/layanan/bandara-dan-penjemputan.webp",
    details: [
      "Kesesuaian untuk kebutuhan kedatangan dan keberangkatan dari Kualanamu.",
      "Sesuai untuk perjalanan bisnis, keluarga, maupun tujuan wisata.",
      "Koordinasi lebih mudah sejak penjemputan sampai pengantaran.",
      "Cocok untuk perjalanan yang mengutamakan efisiensi waktu.",
    ],
    accent: "Efisiensi waktu",
  },
];

export function ServicePackages() {
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");

  const handlePackageClick = (packageName: string) => {
    setSelectedPackage(packageName);
    setIsWhatsAppModalOpen(true);
  };

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {packages.map((pkg) => (
          <article key={pkg.id} className="group overflow-hidden rounded-[28px] border border-border/70 bg-card/90 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.48)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(15,23,42,0.6)]">
            <div className="overflow-hidden bg-black">
              <Image src={pkg.image} alt={pkg.name} width={900} height={900} className="aspect-square w-full object-contain" />
            </div>

            <div className="p-6">
              <span className="mb-4 inline-flex h-7 w-48 items-center justify-start whitespace-nowrap rounded-full border border-primary/30 bg-primary/10 px-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-primary">{pkg.accent}</span>
              <div className="mb-4 flex items-center gap-2 text-primary">
                {pkg.id === "lepasKunci" && <Users className="h-4 w-4" />}
                {pkg.id === "dalamKota" && <ShieldCheck className="h-4 w-4" />}
                {pkg.id === "wisataToba" && <MapPinned className="h-4 w-4" />}
                {pkg.id === "sewaBulanan" && <CheckCircle2 className="h-4 w-4" />}
                {pkg.id === "weddingCar" && <Users className="h-4 w-4" />}
                {pkg.id === "airport" && <PlaneTakeoff className="h-4 w-4" />}
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">{pkg.name}</span>
              </div>

              <h3 className="text-2xl font-bold tracking-[-0.04em]">{pkg.name}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{pkg.subtitle}</p>

              <ul className="mt-5 space-y-3">
                {pkg.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <Button type="button" onClick={() => handlePackageClick(pkg.name)} className="mt-6 w-full rounded-full bg-primary text-primary-foreground font-semibold">
                Konsultasi kebutuhan <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </article>
        ))}
      </div>

      <WhatsAppModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        message={selectedPackage ? `Halo Medina Rentcar, saya tertarik dengan layanan ${selectedPackage}.` : "Halo Medina Rentcar, saya tertarik untuk menyewa mobil."}
        phoneNumber="6282277757234"
      />
    </div>
  );
}
