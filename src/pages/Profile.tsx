import { PROFILE_AVATAR } from '../data/mock'
import GoldThread from '../components/GoldThread'

export default function Profile() {
  return (
    <div className="bg-background text-on-background font-body selection:bg-primary-fixed selection:text-on-primary-fixed">
      <header className="bg-background flex items-center justify-between px-6 py-4 w-full z-50 fixed top-0">
        <div className="flex items-center gap-4">
          <button className="material-symbols-outlined text-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform duration-200">menu</button>
        </div>
        <h1 className="font-headline text-[32px] leading-[40px] font-semibold text-primary tracking-widest uppercase">KRAL</h1>
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden hover:opacity-80 transition-opacity cursor-pointer">
            <img className="w-full h-full object-cover" src={PROFILE_AVATAR} alt="Profil" />
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 px-5 md:px-16 max-w-[1280px] mx-auto">
        <section className="flex flex-col items-center text-center mb-16">
          <div className="relative mb-6">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-primary p-1">
              <div className="w-full h-full rounded-full overflow-hidden">
                <img className="w-full h-full object-cover" src={PROFILE_AVATAR} alt="Ahmet Yılmaz" />
              </div>
            </div>
          </div>
          <h2 className="font-headline text-[32px] leading-[40px] font-semibold text-on-surface mb-2">Ahmet Yılmaz</h2>
          <p className="text-on-surface-variant font-body text-[16px] leading-[24px]">Kral Deneyimi'nde 12. randevu</p>
        </section>

        <GoldThread />

        <div className="bg-surface-container-lowest p-8 rounded-xl luxury-shadow border-2 border-primary/20 hover:border-primary transition-all cursor-pointer group mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-primary-fixed p-4 rounded-lg">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>swap_horiz</span>
              </div>
              <div>
                <h3 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">Kuaför Değiştir</h3>
                <p className="text-on-surface-variant text-[16px] leading-[24px]">QR kodu tarayarak veya listeden seçerek kuaförünüzü değiştirin</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">chevron_right</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 space-y-6">
            <div className="bg-surface-container-lowest p-8 rounded-xl luxury-shadow">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">person_outline</span>
                <h3 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">Hesap Bilgileri</h3>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-[12px] font-medium text-on-surface-variant uppercase tracking-widest px-4">İsim</p>
                  <div className="flex items-center justify-between bg-surface-container px-6 py-3 rounded-full border border-outline-variant">
                    <p className="text-[18px] leading-[28px] text-on-surface">Ahmet Yılmaz</p>
                    <button className="material-symbols-outlined text-outline hover:text-primary transition-colors">edit</button>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-[12px] font-medium text-on-surface-variant uppercase tracking-widest px-4">Telefon</p>
                  <div className="flex items-center justify-between bg-surface-container px-6 py-3 rounded-full border border-outline-variant">
                    <p className="text-[18px] leading-[28px] text-on-surface">+90 532 123 45 67</p>
                    <button className="material-symbols-outlined text-outline hover:text-primary transition-colors">edit</button>
                  </div>
                </div>
                <button className="w-full mt-8 py-4 bg-primary text-on-primary rounded-full text-[14px] font-semibold uppercase tracking-widest shadow-lg hover:opacity-90 transition-all active:scale-95 duration-200">
                  Profili Kaydet
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-xl luxury-shadow">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">calendar_month</span>
                  <h3 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">Randevu Geçmişi</h3>
                </div>
                <button className="text-primary text-[14px] font-semibold hover:underline decoration-1 underline-offset-4">Tümünü Gör</button>
              </div>
              <div className="group cursor-pointer border border-outline-variant rounded-lg p-6 hover:bg-surface-container transition-colors duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="bg-primary-fixed p-4 rounded-lg">
                      <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>content_cut</span>
                    </div>
                    <div>
                      <h4 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface mb-1">Kral Deneyimi</h4>
                      <p className="text-on-surface-variant text-[16px] leading-[24px]">12 Eylül, 14:30 • Berber Ali</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 space-y-6">
            <div className="bg-surface-container-lowest p-8 rounded-xl luxury-shadow">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">settings</span>
                <h3 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">Ayarlar & Tercihler</h3>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-[12px] font-medium text-on-surface-variant uppercase tracking-widest px-4">İsim</p>
                  <div className="flex items-center justify-between bg-surface-container px-6 py-3 rounded-full border border-outline-variant">
                    <p className="text-[18px] leading-[28px] text-on-surface">Ahmet Yılmaz</p>
                    <button className="material-symbols-outlined text-outline hover:text-primary transition-colors">edit</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-xl luxury-shadow">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">support_agent</span>
                <h3 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">Destek</h3>
              </div>
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-4 border border-outline-variant rounded-lg hover:border-primary transition-all">
                  <span className="font-body text-[16px] leading-[24px] text-on-surface">Yardım Merkezi</span>
                  <span className="material-symbols-outlined text-outline">help_outline</span>
                </button>
                <button className="w-full flex items-center justify-center gap-2 p-4 border border-error/20 bg-error-container/20 text-error rounded-lg hover:bg-error-container/40 transition-all text-[14px] font-semibold uppercase tracking-widest active:scale-95 duration-200">
                  <span className="material-symbols-outlined text-[20px]">logout</span>
                  Çıkış Yap
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
