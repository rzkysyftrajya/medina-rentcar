import Link from "next/link";

const sections = [
  {
    title: "1. Definisi",
    content:
      "Kami, Perusahaan, atau Medina Rentcar merujuk pada penyedia layanan sewa kendaraan. Anda atau Penyewa merujuk pada individu atau entitas yang menyewa kendaraan dari kami. Kendaraan merujuk pada mobil yang disewakan.",
  },
  {
    title: "2. Persyaratan penyewa",
    content:
      "Penyewa wajib memiliki Surat Izin Mengemudi (SIM A) yang masih berlaku. Penyewa wajib menyerahkan fotokopi atau foto asli dari Kartu Tanda Penduduk (E-KTP), SIM A, dan satu dokumen identitas tambahan seperti NPWP, Paspor, atau ID Card perusahaan. Penyewa dari luar kota diwajibkan menunjukkan bukti tiket pesawat kedatangan sebagai jaminan tambahan. Perusahaan berhak menolak permohonan sewa jika penyewa tidak memenuhi persyaratan verifikasi yang ditentukan.",
  },
  {
    title: "3. Penggunaan kendaraan",
    content:
      "Kendaraan tidak boleh digunakan untuk kegiatan ilegal, termasuk balapan, tindak kriminal, atau mengangkut barang terlarang. Penyewa bertanggung jawab penuh atas semua denda parkir, pelanggaran lalu lintas, dan biaya tol selama masa sewa. Kendaraan tidak boleh digadaikan atau disewakan kembali kepada pihak ketiga. Penggunaan kendaraan hanya diizinkan untuk wilayah yang telah disepakati saat pemesanan.",
  },
  {
    title: "4. Pembayaran dan durasi sewa",
    content:
      "Durasi sewa harian adalah 24 jam. Pembayaran uang muka (DP) minimal 50% diperlukan untuk konfirmasi pemesanan. Pelunasan dilakukan pada saat serah terima kendaraan di awal masa sewa. Jika terjadi kelebihan waktu, ketentuan lebih lanjut akan disesuaikan dengan jadwal sewa yang telah disepakati.",
  },
  {
    title: "5. Asuransi dan kerusakan",
    content:
      "Semua kendaraan kami dilindungi oleh asuransi All Risk. Jika terjadi kecelakaan atau kerusakan, penyewa wajib segera melaporkan kejadian kepada kami. Asuransi tidak mencakup kerusakan yang disebabkan oleh kelalaian penyewa, seperti kunci hilang, kerusakan interior karena merokok, banjir, atau kerusuhan. Biaya perbaikan untuk kerusakan semacam itu akan ditanggung sepenuhnya oleh penyewa.",
  },
  {
    title: "6. Pembatalan",
    content:
      "Pembatalan yang dilakukan lebih dari 24 jam sebelum waktu sewa dimulai, uang muka akan dikembalikan 50%. Pembatalan yang dilakukan kurang dari 24 jam sebelum waktu sewa dimulai, uang muka tidak dapat dikembalikan.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="section-shell py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label">Syarat & ketentuan</span>
          <h1 className="mt-5 text-4xl font-black tracking-[-0.06em] md:text-6xl">Informasi penting sebelum mulai perjalanan.</h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">Silakan baca ketentuan berikut dengan jelas sebelum melakukan pemesanan atau menggunakan layanan kami.</p>
        </div>
      </section>

      <section className="section-shell pb-16 md:pb-24">
        <div className="mx-auto max-w-4xl space-y-5">
          {sections.map((section) => (
            <article key={section.title} className="surface-panel p-6 md:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.04em] text-primary md:text-3xl">{section.title}</h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">{section.content}</p>
            </article>
          ))}

          <div className="surface-panel p-6 md:p-8">
            <p className="text-base leading-7 text-muted-foreground md:text-lg">
              Dengan melakukan pemesanan, Anda dianggap telah membaca, memahami, dan menyetujui semua syarat dan ketentuan yang tercantum di halaman ini. Jika ada kebutuhan atau pertanyaan lebih lanjut, silakan hubungi kami melalui halaman <Link href="/kontak" className="font-semibold text-primary underline-offset-4 hover:underline">kontak</Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
