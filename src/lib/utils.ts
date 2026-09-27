import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

declare global {
  interface Window {
    gtag_report_conversion?: (url?: string) => false;
  }
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function reportWhatsAppConversion() {
  window.gtag_report_conversion?.();
}

// Fungsi untuk membuka WhatsApp langsung tanpa popup
export function openWhatsApp(message: string, phoneNumber: string = "6282277757234") {
  reportWhatsAppConversion();
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}
