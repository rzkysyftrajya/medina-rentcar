import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Script from "next/script";
import Link from "next/link";

const faqData = {
  umum: [
    {
      question: "Apa saja syarat untuk sewa mobil lepas kunci?",
      answer:
        "Untuk sewa lepas kunci, Anda wajib menyediakan dokumen berikut: E-KTP, SIM A yang masih berlaku, dan bukti identitas lain seperti NPWP atau Paspor. Bagi penyewa dari luar kota, diwajibkan untuk menunjukkan bukti tiket pesawat sebagai jaminan tambahan. Di wajibkan menggunakan deposit.",
    },
    {
      question: "Apakah layanan antar-jemput di Bandara Kualanamu tersedia?",
      answer:
        "Ya, kami menyediakan layanan antar-jemput gratis di Bandara Internasional Kualanamu. Tim kami akan menunggu Anda di pintu kedatangan dengan papan nama untuk kemudahan.",
    },
    {
      question: "Bolehkah mobil dibawa keluar kota Medan?",
      answer:
        "Tentu saja. Anda bisa menggunakan mobil kami untuk perjalanan ke luar kota. Mohon informasikan kepada kami destinasi tujuan Anda saat melakukan pemesanan untuk penyesuaian dan memastikan mobil dalam kondisi terbaik untuk perjalanan jauh.",
    },
    {
      question: "Bagaimana kondisi mobil yang disewakan?",
      answer:
        "Kami sangat bangga dengan kualitas armada kami. Semua mobil kami adalah model tahun terbaru yang selalu dirawat secara berkala di bengkel resmi. Kebersihan interior dan eksterior juga menjadi prioritas utama kami sebelum mobil diserahkan kepada Anda.",
    },
  ],
  pembayaran: [
    {
      question: "Bagaimana cara melakukan pembayaran?",
      answer:
        "Pembayaran dapat dilakukan melalui transfer bank atau pembayaran tunai. Uang muka (DP) sebesar 50% wajib dibayarkan saat booking untuk mengunci jadwal, dan pelunasan dilakukan saat serah terima kendaraan.",
    },
    {
      question: "Apakah kebutuhan operasional sudah termasuk BBM?",
      answer:
        "Untuk paket dengan sopir dalam kota, kebutuhan BBM biasanya sudah termasuk dalam koordinasi awal. Untuk lepas kunci, kami mengaplikasikan kebijakan pengembalian BBM sesuai level saat mobil diterima.",
    },
    {
      question:
        "Apakah ada ketentuan tambahan untuk kelebihan waktu sewa?",
      answer:
        "Ya, ketentuan tambahan berlaku apabila mobil dikembalikan melebihi waktu sewa yang telah disepakati. Penyesuaian biasanya dihitung berdasarkan durasi kelebihan dan perjanjian awal yang telah disepakati.",
    },
    {
      question: "Apakah ada deposit atau uang jaminan?",
      answer:
        "Untuk beberapa jenis sewa lepas kunci atau penyewa baru, kami mungkin akan meminta deposit yang besarnya bervariasi tergantung jenis mobil. Deposit ini akan dikembalikan sepenuhnya setelah masa sewa berakhir dan mobil dikembalikan dalam kondisi baik.",
    },
  ],
  syarat: [
    {
      question: "Apakah layanan sewa sudah termasuk asuransi?",
      answer:
        "Ya, semua unit kami diasuransikan (All Risk). Namun, jika terjadi kerusakan atau kecelakaan, ada biaya klaim asuransi (Own Risk / Deductible) yang menjadi tanggungan penyewa, sesuai dengan ketentuan polis asuransi.",
    },
    {
      question:
        "Apa yang harus dilakukan jika terjadi kerusakan atau kecelakaan?",
      answer:
        "Harap tetap tenang dan segera hubungi kami. Jangan melakukan perbaikan apapun tanpa persetujuan dari kami. Tim kami akan memberikan instruksi lebih lanjut dan bantuan yang diperlukan. Pastikan untuk mendokumentasikan kejadian dengan foto jika memungkinkan.",
    },
    {
      question: "Apakah ada batasan kilometer harian?",
      answer:
        "Pada umumnya, tidak ada batasan kilometer untuk penggunaan di dalam wilayah Sumatera Utara. Namun, untuk perjalanan sangat jauh ke luar provinsi, mohon diskusikan terlebih dahulu dengan tim kami.",
    },
    {
      question: "Bagaimana prosedur pembatalan sewa?",
      answer:
        "Jika pembatalan dilakukan lebih dari 24 jam sebelum waktu sewa, uang muka (DP) akan kami kembalikan 50%. Jika pembatalan dilakukan kurang dari 24 jam, maka uang muka tidak dapat dikembalikan.",
    },
  ],
};

const allFaqs = [...faqData.umum, ...faqData.pembayaran, ...faqData.syarat];

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FAQPage() {
  return (
    <>
      <Script
        id="faq-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />

      <div className="bg-background text-foreground">
        <section className="section-shell py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-label">FAQ</span>
            <h1 className="mt-5 text-4xl font-black tracking-[-0.06em] md:text-6xl">Pertanyaan yang sering ditanyakan.</h1>
            <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">
              Temukan jawaban atas kebutuhan umum, proses booking, dan ketentuan penggunaan armada kami. Bila tidak menemukan jawaban yang Anda perlukan, kami siap menjawab melalui kontak yang tersedia.
            </p>
          </div>
        </section>

        <section className="section-shell pb-16 md:pb-24">
          <div className="mx-auto max-w-5xl animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <Tabs defaultValue="umum" className="w-full">
              <TabsList className="mb-8 grid w-full grid-cols-1 gap-2 sm:grid-cols-3">
                <TabsTrigger value="umum" className="w-full rounded-full">Umum</TabsTrigger>
                <TabsTrigger value="pembayaran" className="w-full rounded-full">Pembayaran</TabsTrigger>
                <TabsTrigger value="syarat" className="w-full rounded-full">Syarat</TabsTrigger>
              </TabsList>

              <TabsContent value="umum">
                <Accordion type="single" collapsible className="w-full space-y-3">
                  {faqData.umum.map((item, index) => (
                    <FaqItem key={`umum-${index}`} item={item} index={index} />
                  ))}
                </Accordion>
              </TabsContent>

              <TabsContent value="pembayaran">
                <Accordion type="single" collapsible className="w-full space-y-3">
                  {faqData.pembayaran.map((item, index) => (
                    <FaqItem key={`pembayaran-${index}`} item={item} index={index} />
                  ))}
                </Accordion>
              </TabsContent>

              <TabsContent value="syarat">
                <Accordion type="single" collapsible className="w-full space-y-3">
                  {faqData.syarat.map((item, index) => (
                    <FaqItem key={`syarat-${index}`} item={item} index={index} />
                  ))}
                </Accordion>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </div>
    </>
  );
}

const FaqItem = ({ item, index }: { item: { question: string; answer: string }; index: number }) => (
  <AccordionItem value={`item-${index}`} className="overflow-hidden rounded-[22px] border border-border/80 bg-card/80">
    <AccordionTrigger className="flex w-full items-center justify-between gap-4 p-5 text-left hover:no-underline md:p-6">
      <span className="text-base font-semibold text-left md:text-xl">{item.question}</span>
    </AccordionTrigger>
    <AccordionContent className="border-t border-border/80 bg-background/80 p-5 text-sm leading-7 text-muted-foreground md:p-6 md:text-base">
      {item.answer}
    </AccordionContent>
  </AccordionItem>
);
