"use client";

import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import {
  Menu,
  X,
  Car,
  LayoutList,
  GalleryHorizontal,
  Info,
  FileQuestion,
  Mail,
  FileText,
  Home,
} from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Separator } from "./ui/separator";
import { motion, AnimatePresence } from "framer-motion";
import { WhatsAppModal } from "./whatsapp-modal";

export function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 3.97-3.3 6.85-7.3 6.68-3.93-.17-6.92-3.42-6.67-7.35.24-3.79 3.52-6.65 7.3-6.38v4.17c-1.5-.22-2.84.74-3.11 2.23-.29 1.62.96 3.14 2.6 3.16 1.62.02 2.75-1.2 2.75-2.96V.02h.37Z" />
    </svg>
  );
}

const bulbs = [
  { x: 55, y: 33, color: "#f6d579" },
  { x: 155, y: 43, color: "#e34d54" },
  { x: 255, y: 47, color: "#f6d579" },
  { x: 355, y: 40, color: "#64c783" },
  { x: 455, y: 29, color: "#f6d579" },
  { x: 555, y: 30, color: "#e34d54" },
  { x: 655, y: 41, color: "#f6d579" },
  { x: 755, y: 47, color: "#64c783" },
  { x: 855, y: 43, color: "#f6d579" },
  { x: 955, y: 33, color: "#e34d54" },
  { x: 1055, y: 29, color: "#f6d579" },
  { x: 1155, y: 36, color: "#64c783" },
  { x: 1255, y: 45, color: "#f6d579" },
  { x: 1355, y: 42, color: "#e34d54" },
];

function NavbarChristmasLights() {
  return (
    <div className="holiday-navbar-light-row" aria-hidden="true">
      <svg
        className="holiday-navbar-lights-svg"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
      >
        <path
          d="M0 15 C70 15 85 24 155 32 S225 39 255 37 S325 26 355 29 S425 18 455 19 S525 24 555 21 S625 26 655 30 S725 39 755 37 S825 33 855 32 S925 23 955 23 S1025 16 1055 17 S1125 25 1155 26 S1225 35 1255 34 S1325 33 1355 30 S1415 28 1440 30"
          className="holiday-light-wire"
        />
      </svg>
      {bulbs.map(({ x, y, color }, index) => (
        <span
          key={x}
          className="holiday-navbar-ornament"
          style={{
            left: `${(x / 1440) * 100}%`,
            top: `${y - 5}px`,
            animationDelay: `${(index % 5) * 0.22}s`,
          }}
        >
          <span className="holiday-navbar-drop" />
          <span
            className="holiday-navbar-bulb"
            style={{ backgroundColor: color, color }}
          />
        </span>
      ))}
    </div>
  );
}

export function Header() {
  const navItems = [
    { href: "/", label: "Beranda", icon: <Home className="h-5 w-5" /> },
    { href: "/armada", label: "Armada", icon: <Car className="h-5 w-5" /> },
    { href: "/layanan", label: "Layanan", icon: <LayoutList className="h-5 w-5" /> },
    { href: "/galeri", label: "Galeri", icon: <GalleryHorizontal className="h-5 w-5" /> },
    { href: "/tentang", label: "Tentang", icon: <Info className="h-5 w-5" /> },
    { href: "/faq", label: "FAQ", icon: <FileQuestion className="h-5 w-5" /> },
    { href: "/kontak", label: "Kontak", icon: <Mail className="h-5 w-5" />, desktopHidden: true },
    { href: "/syarat-ketentuan", label: "Syarat & Ketentuan", icon: <FileText className="h-5 w-5" />, desktopHidden: true },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = React.useState(false);
  const pathname = usePathname();
  const whatsappMessage = "Halo Medina Rentcar, saya tertarik untuk menyewa mobil.";

  React.useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="holiday-navbar sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <NavbarChristmasLights />
        <div className="section-shell flex h-20 items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.webp" alt="Medina Rentcar Logo" width={180} height={42} className="h-10 w-auto" priority />
          </Link>

          <div className="hidden flex-1 items-center justify-end gap-4 md:flex">
            <nav className="flex items-center gap-1 rounded-full border border-border/70 bg-card/80 px-2 py-2 shadow-[0_12px_30px_-20px_rgba(15,23,42,0.35)]">
              {navItems.filter((item) => !item.desktopHidden).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all",
                    pathname === item.href ? "bg-primary/10 text-primary" : "text-foreground/75 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Button
              type="button"
              onClick={() => setIsWhatsAppModalOpen(true)}
              className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-2.5 text-sm font-semibold shadow-[0_18px_30px_-18px_rgba(203,141,37,0.8)]"
            >
              Tanya Armada
            </Button>
          </div>

          <div className="md:hidden">
            <Button type="button" variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen((value) => !value)}>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              <span className="sr-only">Buka menu</span>
            </Button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-background/95 px-5 pb-8 pt-4 backdrop-blur-md md:hidden">
            <motion.div initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="flex h-full flex-col">
              <div className="flex items-center justify-between pb-4">
                <Link href="/" className="flex items-center gap-2">
                  <Image src="/logo.webp" alt="Medina Rentcar Logo" width={180} height={42} className="h-10 w-auto" priority />
                </Link>
                <Button type="button" variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="h-6 w-6" />
                </Button>
              </div>

              <nav className="mt-4 flex flex-1 flex-col gap-2 overflow-y-auto">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                      pathname === item.href ? "bg-primary/10 text-primary" : "text-foreground/80 hover:bg-secondary"
                    )}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>

              <Separator className="my-4" />
              <Button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsWhatsAppModalOpen(true);
                }}
                className="w-full rounded-full bg-primary text-primary-foreground py-6 text-base font-semibold"
              >
                Tanya Armada
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <WhatsAppModal isOpen={isWhatsAppModalOpen} onClose={() => setIsWhatsAppModalOpen(false)} message={whatsappMessage} phoneNumber="6282277757234" />
    </>
  );
}
