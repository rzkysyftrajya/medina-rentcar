"use client";

import { Button } from "@/components/ui/button";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Script from "next/script";
import { useState } from "react";
import { WhatsAppModal } from "@/components/whatsapp-modal";

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Hubungi MEDINA RENTCAR MEDAN",
  description:
    "Informasi kontak untuk MEDINA RENTCAR MEDAN di Medan dan sekitarnya.",
  url: "https://Medinasewamobilmedankulanamu.com/kontak",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://Medinasewamobilmedankulanamu.com/kontak",
  },
};

export default function ContactPage() {
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const whatsappMessage = "Halo Medina Rentcar, saya tertarik untuk menyewa mobil.";

  return (
    <>
      <Script
        id="contact-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      <div className="bg-background text-foreground">
        <section className="section-shell py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-label">Kontak</span>
            <h1 className="mt-5 text-4xl font-black tracking-[-0.06em] md:text-6xl">MEDINA RENTCAR MEDAN</h1>
            <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">
              Hubungi kami untuk konsultasi kebutuhan sewa mobil di Medan, perjalanan wisata, atau kebutuhan transportasi yang lebih terencana.
            </p>
          </div>
        </section>

        <section className="section-shell pb-16 md:pb-24">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="surface-panel p-6 md:p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Telepon</p>
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.04em]">WhatsApp</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Jalur cepat untuk booking, jadwal, dan kebutuhan mobil yang lebih spesifik.</p>
              <Button type="button" onClick={() => setIsWhatsAppModalOpen(true)} className="mt-6 w-full rounded-full bg-primary text-primary-foreground font-semibold">
                0822-7775-7234
              </Button>
            </div>

            <div className="surface-panel p-6 md:p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Email</p>
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.04em]">Hubungi via email</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Untuk pertanyaan umum, kebutuhan operasional, dan percakapan yang lebih terperinci.</p>
              <a href="mailto:medinarentcarmedan@gmail.com" className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground">medinarentcarmedan@gmail.com</a>
            </div>

            <div className="surface-panel p-6 md:p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Lokasi</p>
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.04em]">Kantor pusat</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Jl. Sempurna Gg. Mawar No.12 dusun II, sambirejo timur, Kec. Medan Tembung, Kabupaten Deli Serdang, Sumatera Utara 20371</p>
              <a href="https://maps.app.goo.gl/hs6YVJcmubyxizxi8" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground">Lihat lokasi</a>
            </div>
          </div>

          <div className="mt-8 surface-panel overflow-hidden p-3 md:p-4">
            <div className="overflow-hidden rounded-[24px] border border-border/80">
              <iframe src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.9722494114576!2d98.77453057381395!3d3.5938370502605745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x303137a8ded38db1%3A0x698e30b68ac357e5!2sPT.VICKY%20RENTAL%20NUSANTARA!5e0!3m2!1sid!2sid!4v1754893376483!5m2!1sid!2sid`} width="100%" height="420" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="surface-panel p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                <MessageCircle className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold tracking-[-0.04em]">Jalur komunikasi utama</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">WhatsApp menjadi pilihan paling cepat untuk koordinasi jadwal, tujuan perjalanan, dan kebutuhan khusus lainnya.</p>
            </div>

            <div className="surface-panel p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold tracking-[-0.04em]">Kunjungan langsung</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Bisa datang langsung ke kantor untuk konsultasi mobil yang sesuai dengan kebutuhan keluarga, bisnis, atau titik tujuan perjalanan Anda.</p>
            </div>
          </div>
        </section>
      </div>

      <WhatsAppModal isOpen={isWhatsAppModalOpen} onClose={() => setIsWhatsAppModalOpen(false)} message={whatsappMessage} phoneNumber="6282277757234" />
    </>
  );
}
