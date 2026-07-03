import { HERO_IMAGE } from '../data/mock'

export default function Onboarding() {
  return (
    <div className="relative h-dvh w-full flex flex-col justify-between overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="w-full h-full bg-cover bg-center scale-105"
          style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
        />
      </div>

      <header className="relative z-20 flex items-center justify-center pt-12">
        <h1 className="font-headline text-[32px] leading-[40px] font-semibold text-white tracking-[0.3em] uppercase drop-shadow-lg">
          KRAL
        </h1>
      </header>

      <main className="relative z-20 px-6 md:px-16 mb-16 max-w-[1280px] mx-auto w-full">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-8">
          <div className="w-16 gold-thread opacity-60 mb-2" />
          <div className="fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="font-headline text-[36px] leading-[44px] font-bold text-white leading-tight">
              Krallara Layık<br />
              <span className="text-primary-fixed-dim italic">Tıraş Seni Bekliyor</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-8 w-full sm:w-auto fade-in" style={{ animationDelay: '0.6s' }}>
            <button
              onClick={() => window.location.href = '/kayit'}
              className="w-full sm:w-auto px-10 py-4 bg-error text-white rounded-full font-body text-[14px] font-semibold uppercase tracking-widest hover:bg-error/90 transition-all active:scale-95 duration-200 h-14 flex items-center justify-center"
            >
              KAYIT OL
            </button>
          </div>
        </div>
      </main>

      <footer className="relative z-20 w-full flex flex-col items-center pb-12 fade-in" style={{ animationDelay: '0.8s' }}>
        <div className="flex space-x-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-primary ring-4 ring-primary/20" />
          <span className="w-2 h-2 rounded-full bg-white/30" />
          <span className="w-2 h-2 rounded-full bg-white/30" />
        </div>
        <div className="flex flex-col items-center text-white/50 space-y-2">
          <span className="text-[12px] leading-[16px] font-medium uppercase tracking-tighter opacity-70">Aşağı Kaydır</span>
          <span className="material-symbols-outlined animate-bounce text-primary" style={{ fontVariationSettings: "'wght' 200" }}>
            expand_more
          </span>
        </div>
      </footer>

      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-white/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  )
}
