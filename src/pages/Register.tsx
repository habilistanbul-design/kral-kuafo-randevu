import { PROFILE_BG } from '../data/mock'

export default function Register() {
  return (
    <div
      className="min-h-dvh text-white font-body selection:bg-primary-container selection:text-on-primary-container"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url("${PROFILE_BG}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundAttachment: 'fixed',
      }}
    >
      <header className="w-full top-0 sticky flex items-center justify-between px-5 md:px-16 h-20 z-50">
        <div className="flex items-center gap-4">
          <button className="hover:opacity-80 transition-opacity active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-primary text-2xl">arrow_back</span>
          </button>
        </div>
        <h1 className="font-headline text-[32px] leading-[40px] font-semibold text-white tracking-[0.3em] uppercase drop-shadow-lg">
          KRAL
        </h1>
        <div className="w-10" />
      </header>

      <main className="max-w-[500px] mx-auto px-5 pt-8 pb-16 flex flex-col items-center">
        <div className="text-center mb-12">
          <p className="font-body text-[16px] leading-[24px] opacity-70 text-white">Zanaatkar bir dokunuş için ilk adımı atın.</p>
        </div>

        <div className="relative group mb-12">
          <div className="w-32 h-32 rounded-full overflow-hidden border border-outline-variant bg-surface-container-low flex items-center justify-center shadow-sm relative group-hover:shadow-md transition-shadow">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-primary/40 group-hover:text-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-4xl">photo_camera</span>
              <span className="font-body text-[10px] font-medium uppercase mt-1">Görsel Seç</span>
            </div>
          </div>
          <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-sm">add</span>
          </button>
        </div>

        <form className="w-full space-y-10" onSubmit={e => e.preventDefault()}>
          <div className="relative w-full" style={{ transition: 'transform 0.3s' }}>
            <input
              className="input-underline w-full py-4 text-[18px] leading-[28px] font-body placeholder-transparent peer rounded-full px-4"
              id="full_name"
              placeholder=" "
              type="text"
            />
            <label
              className="absolute left-0 -top-1.5 text-[12px] font-medium uppercase tracking-widest transition-all peer-placeholder-shown:text-[18px] peer-placeholder-shown:top-4 peer-placeholder-shown:text-outline peer-focus:-top-1.5 peer-focus:text-primary peer-focus:text-[12px] text-white peer-placeholder-shown:left-4"
              htmlFor="full_name"
            >
              Ad Soyad
            </label>
          </div>

          <div className="relative w-full">
            <input
              className="input-underline w-full py-4 text-[18px] leading-[28px] font-body placeholder-transparent peer rounded-full px-4"
              id="phone"
              placeholder=" "
              type="tel"
            />
            <label
              className="absolute left-0 -top-1.5 text-[12px] font-medium uppercase tracking-widest transition-all peer-placeholder-shown:text-[18px] peer-placeholder-shown:top-4 peer-placeholder-shown:text-outline peer-focus:-top-1.5 peer-focus:text-primary peer-focus:text-[12px] text-white peer-placeholder-shown:left-4"
              htmlFor="phone"
            >
              Telefon Numarası
            </label>
          </div>

          <div className="gold-thread" />

          <div className="flex items-start gap-3 py-2">
            <div className="flex items-center h-5" style={{ transition: 'transform 0.3s' }}>
              <input className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary" id="terms" type="checkbox" />
            </div>
            <label className="text-[12px] leading-tight text-white font-medium" htmlFor="terms">
              <span className="text-white">Kullanım koşulları</span> ve <span className="text-white">KVKK metnini</span> okudum, kabul ediyorum.
            </label>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-error text-white rounded-full font-body text-[14px] font-semibold tracking-[0.2em] shadow-lg hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-3 h-14"
            >
              KAYIT OL
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </div>
        </form>

        <footer className="mt-12 text-center">
          <p className="font-body text-[16px] leading-[24px] text-white">
            Zaten üye misiniz?
            <a className="text-primary font-bold ml-1 hover:underline underline-offset-4 decoration-primary/30" href="#">Giriş Yap</a>
          </p>
        </footer>
      </main>
    </div>
  )
}
