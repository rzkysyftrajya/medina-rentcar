import { Gift, Sparkles } from "lucide-react";

function ChristmasTree({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 160"
      fill="none"
      className={className}
    >
      <path d="m60 5 5.2 12.1 13.1 1-10 8.3 3.2 12.7L60 32.2l-11.5 7 3.2-12.8-10-8.3 13.1-1L60 5Z" fill="#F2CF72" />
      <path d="m60 22-24 34h13L28 82h17L20 111h80L75 82h17L71 56h13L60 22Z" fill="#176344" stroke="#B6D2A8" strokeOpacity=".42" strokeWidth="1.5" />
      <path d="m60 39-15 20h9L38 82h12l-17 22h54L70 82h12L66 59h9L60 39Z" fill="#24784F" />
      <path d="M60 48c-17 9 18 12 0 21s18 11 0 20 17 10 0 17" stroke="#E9C365" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M60 111v22" stroke="#8D552F" strokeWidth="9" strokeLinecap="round" />
      <circle cx="48" cy="61" r="3.4" fill="#C94145" stroke="#F7DFA0" strokeWidth="1" />
      <circle cx="69" cy="72" r="3.4" fill="#E7BE53" stroke="#FFF0BB" strokeWidth="1" />
      <circle cx="47" cy="87" r="3.4" fill="#C94145" stroke="#F7DFA0" strokeWidth="1" />
      <circle cx="72" cy="96" r="3.4" fill="#E7BE53" stroke="#FFF0BB" strokeWidth="1" />
      <circle cx="58" cy="52" r="2" fill="#FFF2C8" />
      <circle cx="58" cy="78" r="2" fill="#FFF2C8" />
      <circle cx="58" cy="101" r="2" fill="#FFF2C8" />
    </svg>
  );
}

function NewYearSparkle() {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 80" fill="none" className="h-12 w-12 shrink-0 text-amber-200 sm:h-16 sm:w-16">
      <path d="M40 4v18M40 58v18M4 40h18M58 40h18M14.5 14.5l12.7 12.7m25.6 25.6 12.7 12.7m0-51L52.8 27.2M27.2 52.8 14.5 65.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 27c2 8 5 11 13 13-8 2-11 5-13 13-2-8-5-11-13-13 8-2 11-5 13-13Z" fill="#F4D783" />
      <circle cx="40" cy="40" r="3" fill="#FFF7DF" />
      <circle cx="14" cy="32" r="2" fill="#C94D4E" />
      <circle cx="65" cy="24" r="2" fill="#C94D4E" />
      <circle cx="62" cy="59" r="2" fill="#F4D783" />
    </svg>
  );
}

export function SeasonalDecor() {
  return (
    <section
      aria-label="Ucapan Natal dan Tahun Baru Medina Rentcar"
      className="relative z-[41] overflow-hidden border-b border-[#d6b866]/35 bg-[#092c22] text-[#fff8e9]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_110%,rgba(31,112,71,0.55),transparent_52%)]" />
      <div className="section-shell relative flex min-h-[112px] items-center justify-between gap-4 py-3 sm:min-h-[132px] sm:py-4">
        <div className="relative z-10 max-w-xl">
          <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.23em] text-[#e9c66c] sm:text-xs">
            <Gift className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Salam hangat dari Medina Rentcar</span>
          </div>
          <p className="font-serif text-xl font-semibold leading-tight sm:text-2xl md:text-3xl">
            Selamat Natal <span className="text-[#e9c66c]">&</span> Tahun Baru
          </p>
          <p className="mt-1 text-[11px] text-white/70 sm:text-sm">
            Semoga setiap perjalanan membawa cerita indah.
          </p>
        </div>

        <div className="relative flex h-[102px] shrink-0 items-end sm:h-[122px]">
          <NewYearSparkle />
          <ChristmasTree className="relative z-10 h-[84px] w-auto sm:h-[105px]" />
          <ChristmasTree className="relative z-0 -ml-7 h-[66px] w-auto opacity-75 sm:-ml-9 sm:h-[83px]" />
          <ChristmasTree className="relative z-10 -ml-7 h-[76px] w-auto opacity-90 sm:-ml-9 sm:h-[94px]" />
          <Sparkles className="absolute right-0 top-2 h-4 w-4 text-amber-200 sm:right-2 sm:top-1 sm:h-5 sm:w-5" aria-hidden="true" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-[linear-gradient(90deg,#9e2836_0%,#e6c369_35%,#236f4a_70%,#9e2836_100%)]" />
    </section>
  );
}
