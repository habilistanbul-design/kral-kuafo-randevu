import { HERO_BARBERSHOP } from '../data/mock'

export default function QRScanner() {
  return (
    <div className="bg-background text-on-background font-body overflow-hidden">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img
          className="w-full h-full object-cover grayscale-[0.2]"
          src={HERO_BARBERSHOP}
          alt="Barber Shop Interior"
        />
      </div>

      <div className="relative z-20 min-h-screen flex flex-col items-center justify-between py-12 px-5 md:px-16">
        <header className="w-full flex items-center justify-between">
          <button className="w-12 h-12 flex items-center justify-center text-white active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-[32px]">arrow_back</span>
          </button>
          <h1 className="text-white font-headline text-[36px] leading-[44px] font-bold md:text-[48px] md:leading-[56px] tracking-widest uppercase">
            KRAL
          </h1>
          <div className="w-12 h-12 flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-[32px]">flash_on</span>
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center w-full">
          <div className="text-center mb-10">
            <p className="text-white font-headline text-[24px] leading-[32px] font-semibold mb-2">QR Kodunu Okutun</p>
            <p className="text-white/70 font-body text-[16px] leading-[24px]">Kuaförünüzdeki QR kodunu hizalayın</p>
          </div>

          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-primary-fixed-dim rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-primary-fixed-dim rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-primary-fixed-dim rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-primary-fixed-dim rounded-br-lg" />

            <div className="absolute inset-4 border border-white/20 rounded-xl overflow-hidden bg-white/5 backdrop-blur-[2px]">
              <div className="scan-line" />
            </div>

            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-primary-fixed-dim/50" />
          </div>
        </main>

        <footer className="w-full max-w-sm flex flex-col items-center gap-6">
          <button className="w-full h-14 bg-error text-white text-[14px] font-semibold rounded-full shadow-lg hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>qr_code_2</span>
            Kuaförüne Bağlan
          </button>
          <div className="flex items-center gap-4 text-white/50 text-[12px] font-medium">
            <span className="h-[1px] w-12 bg-white/20" />
            Veya
            <span className="h-[1px] w-12 bg-white/20" />
          </div>
          <button className="text-primary-fixed-dim text-[14px] font-semibold underline underline-offset-4 decoration-primary-fixed-dim/30">
            Kodu Manuel Girin
          </button>
          <button className="text-white/70 text-[12px] font-medium hover:text-white transition-colors mt-2">
            Kodsuz Devam Et
          </button>
        </footer>
      </div>
    </div>
  )
}
