import { Gift, Snowflake, Sparkles } from "lucide-react";

const snowfallFlakes = Array.from({ length: 18 }, (_, index) => index);

export function HolidaySnowfall() {
  return (
    <div className="holiday-snowfall" aria-hidden="true">
      {snowfallFlakes.map((flake) => (
        <Snowflake key={flake} className="holiday-snowflake" strokeWidth={1.7} />
      ))}
    </div>
  );
}

function ChristmasTree({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 160" fill="none" className={className}>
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

function HangingChristmasLights() {
  return (
    <svg
      aria-hidden="true"
      className="holiday-hanging-lights"
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
    >
      <path d="M0 5 C180 20 235 51 360 38 S545 10 720 31 S960 55 1080 30 S1290 12 1440 37" className="holiday-light-wire" />
      {bulbs.map(({ x, y, color }, index) => (
        <g key={x} className="holiday-light-bulb" style={{ animationDelay: `${(index % 5) * 0.22}s` }}>
          <path d={`M${x} ${Math.max(7, y - 11)} L${x} ${y - 3}`} className="holiday-light-drop" />
          <rect x={x - 3} y={y - 5} width="6" height="4" rx="1.5" fill={color} />
          <circle cx={x} cy={y + 1} r="5" fill={color} className="holiday-light-glow" />
          <circle cx={x - 1.5} cy={y - 0.5} r="1.2" fill="#fff9dd" opacity=".9" />
        </g>
      ))}
    </svg>
  );
}

export function SeasonalDecor() {
  return (
    <section
      aria-label="Ucapan Natal dan Tahun Baru Medina Rentcar"
      className="holiday-greeting relative z-[41] overflow-hidden"
    >
      <HangingChristmasLights />
      <div className="holiday-greeting-glow" aria-hidden="true" />
      <div className="section-shell relative flex min-h-[148px] items-center justify-between gap-3 pb-3 pt-12 sm:min-h-[164px] sm:pb-4 sm:pt-14">
        <div className="relative z-10 max-w-xl">
          <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e9c66c] sm:text-xs sm:tracking-[0.23em]">
            <Gift className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Salam hangat dari Medina Rentcar</span>
          </div>
          <p className="font-serif text-xl font-semibold leading-tight text-[#fff8e9] sm:text-2xl md:text-3xl">
            Selamat Natal <span className="text-[#e9c66c]">&</span> Tahun Baru
          </p>
          <p className="mt-1 text-[11px] text-white/70 sm:text-sm">
            Semoga setiap perjalanan membawa cerita indah.
          </p>
        </div>

        <div className="relative flex h-[88px] shrink-0 items-end sm:h-[102px]">
          <ChristmasTree className="relative z-10 h-[73px] w-auto sm:h-[88px]" />
          <ChristmasTree className="relative z-0 -ml-6 h-[57px] w-auto opacity-75 sm:-ml-8 sm:h-[70px]" />
          <ChristmasTree className="relative z-10 -ml-6 h-[66px] w-auto opacity-90 sm:-ml-8 sm:h-[80px]" />
          <Sparkles className="absolute right-0 top-0 h-4 w-4 text-amber-200 sm:right-1 sm:h-5 sm:w-5" aria-hidden="true" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-[linear-gradient(90deg,#9e2836_0%,#e6c369_35%,#236f4a_70%,#9e2836_100%)]" />
    </section>
  );
}
