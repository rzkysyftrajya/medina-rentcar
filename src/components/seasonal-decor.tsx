import { Gift } from "lucide-react";

export function SeasonalDecor() {
  return (
    <>
      <div className="holiday-banner">
        <Gift className="h-4 w-4" aria-hidden="true" />
        <span>Selamat Natal & Tahun Baru — rencanakan perjalanan liburan Anda bersama Medina Rentcar</span>
        <span aria-hidden="true">✦</span>
      </div>
      <div className="holiday-lights" aria-hidden="true" />
      <div className="holiday-snowfall" aria-hidden="true" />
      <span className="holiday-corner holiday-corner-top-left" aria-hidden="true">❄</span>
      <span className="holiday-corner holiday-corner-top-right" aria-hidden="true">✦</span>
      <span className="holiday-corner holiday-corner-bottom-left" aria-hidden="true">✦</span>
      <span className="holiday-corner holiday-corner-bottom-right" aria-hidden="true">❄</span>
    </>
  );
}
