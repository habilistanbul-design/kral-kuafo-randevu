import { Link } from 'react-router-dom'
import { barbers, BARBER_PROFILE_AVATAR, HERO_BARBERSHOP, PORTFOLIO_IMAGES } from '../data/mock'

const categories = ['Tümü', 'Saç Kesimi', 'Sakal Tasarımı', 'Cilt Bakımı', 'Kral Paketi']

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <header className="bg-background text-primary fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-sm bg-opacity-90">
        <div className="flex items-center gap-4">
          <button className="hover:opacity-80 transition-opacity active:scale-95 transition-transform duration-200">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="font-headline text-[32px] leading-[40px] font-semibold text-primary tracking-widest uppercase">KRAL</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center overflow-hidden border border-outline-variant">
            <img className="w-full h-full object-cover" src={BARBER_PROFILE_AVATAR} alt="Profil" />
          </div>
        </div>
      </header>

      <main className="pt-16 pb-24 max-w-screen-xl mx-auto">
        <section className="relative w-full h-[400px] md:h-[500px]">
          <div className="w-full h-full">
            <img className="w-full h-full object-cover" src={HERO_BARBERSHOP} alt="Kral Barbershop" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
          <div className="absolute bottom-0 left-6 translate-y-1/2 flex items-end gap-6">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-white luxury-shadow rounded-xl flex items-center justify-center p-2 border border-outline-variant relative z-10">
              <div className="w-full h-full bg-primary-container flex flex-col items-center justify-center text-on-primary">
                <span className="font-headline text-[24px] md:text-[32px] tracking-widest font-semibold">KRAL</span>
                <span className="text-[10px] md:text-[12px] tracking-[0.3em] font-bold">BARBERSHOP</span>
              </div>
            </div>
            <div className="mb-4">
              <h2 className="font-headline text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] font-semibold text-on-surface">Kral Barbershop</h2>
              <p className="font-body text-[16px] leading-[24px] text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">location_on</span>
                Nişantaşı, İstanbul
              </p>
            </div>
          </div>
        </section>

        <div className="h-24" />

        <section className="px-6 mb-16">
          <div className="bg-surface-container-low border border-outline-variant rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 luxury-shadow relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed-dim opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10">
              <div className="bg-primary/10 text-primary text-[12px] font-medium uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-4">Özel Teklif</div>
              <h3 className="font-headline text-[32px] leading-[40px] font-semibold mb-2 text-primary">%20 İndirimli İlk Tıraş</h3>
              <p className="font-body text-[16px] leading-[24px] text-on-surface-variant max-w-md">Premium hizmetimizle tanışmanız için ilk randevunuza özel indirim fırsatını kaçırmayın.</p>
            </div>
            <button className="relative z-10 bg-error text-white font-bold px-10 py-4 rounded-full hover:brightness-110 transition-all active:scale-95 shadow-lg">
              Hemen Kullan
            </button>
          </div>
        </section>

        <section className="px-6 mb-16">
          <div className="bg-surface-container-high border border-outline-variant rounded-xl p-6 luxury-shadow relative overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-primary text-sm">event_upcoming</span>
                  <h3 className="font-headline text-[24px] leading-[32px] font-semibold text-lg text-on-surface uppercase tracking-wider">Yaklaşan Randevunuz</h3>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-outline-variant">
                    <img className="w-full h-full object-cover" src={barbers[0].image} alt={barbers[0].name} />
                  </div>
                  <div>
                    <p className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">{barbers[0].name}</p>
                    <p className="text-[12px] font-medium text-on-surface-variant">Saç Kesimi & Stil</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-on-surface">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  <span className="font-body text-[16px] font-bold">Yarın, 14:30</span>
                </div>
              </div>
              <div className="w-full md:w-auto flex flex-col items-center md:items-end gap-4">
                <div className="bg-primary/10 px-4 py-2 rounded-xl border border-primary/20 text-center">
                  <p className="text-[10px] uppercase tracking-widest text-primary mb-1">Kalan Süre</p>
                  <p className="font-headline text-[24px] leading-[32px] font-semibold text-primary">1 Gün 5 Saat Kaldı</p>
                </div>
                <div className="flex gap-3 w-full">
                  <button className="flex-1 md:flex-none px-6 py-2 rounded-full border border-outline text-on-surface text-[14px] font-semibold hover:bg-surface-variant transition-colors">Ertele</button>
                  <button className="flex-1 md:flex-none px-6 py-2 rounded-full text-on-surface-variant text-[14px] font-semibold hover:text-error transition-colors">İptal Et</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="px-6 mb-16">
          <div className="gold-thread opacity-30" />
        </div>

        <div className="px-6 mb-8 overflow-x-auto flex gap-3 no-scrollbar">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={`shrink-0 px-6 py-2 rounded-full text-[14px] font-semibold transition-all active:scale-95 ${
                i === 0
                  ? 'bg-primary text-on-primary shadow-md'
                  : 'bg-surface-container-high border border-outline-variant text-on-surface-variant hover:bg-surface-variant'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <section className="px-6 mb-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-headline text-[32px] leading-[40px] font-semibold">Usta Eller</h2>
              <p className="font-body text-[16px] leading-[24px] text-on-surface-variant">Kral'ın yetenekli ekibiyle tanışın.</p>
            </div>
            <button className="text-primary text-[14px] font-semibold flex items-center gap-1 hover:underline">
              Tümünü Gör <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {barbers.map(barber => (
              <div key={barber.id} className="bg-white p-6 rounded-xl luxury-shadow flex items-center gap-6 group hover:-translate-y-1 transition-all duration-300">
                <div className="relative w-24 h-24 shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden border-2 border-outline-variant p-1">
                    <img className="w-full h-full object-cover rounded-full" src={barber.image} alt={barber.name} />
                  </div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 bg-primary rounded-full border-2 border-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-[12px] text-white" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <h4 className="font-headline text-[24px] leading-[32px] font-semibold text-lg text-on-surface mb-1">{barber.name}</h4>
                  <p className="text-[12px] font-medium text-on-surface-variant uppercase tracking-wider mb-4">{barber.title}</p>
                  <Link to="/randevu-al" className="block w-full bg-error text-white text-[14px] font-semibold py-2 rounded-full active:scale-95 transition-transform hover:shadow-md text-center no-underline">
                    Randevu Al
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 mb-20">
          <div className="flex items-center justify-center flex-col text-center mb-12">
            <span className="text-primary text-[14px] font-semibold uppercase tracking-[0.2em] mb-2">Sanatımız</span>
            <h2 className="font-headline text-[32px] leading-[40px] font-semibold">Portfolyo</h2>
            <div className="w-12 h-1 bg-primary-container mt-4 rounded-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
            <div className="col-span-2 row-span-2 relative overflow-hidden rounded-xl border border-outline-variant group">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" src={PORTFOLIO_IMAGES[0]} alt="Portfolyo" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-headline text-[24px] leading-[32px] font-semibold">Klasik Kesim</p>
              </div>
            </div>
            <div className="col-span-1 row-span-1 relative overflow-hidden rounded-xl border border-outline-variant group">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" src={PORTFOLIO_IMAGES[1]} alt="Portfolyo" />
            </div>
            <div className="col-span-1 row-span-2 relative overflow-hidden rounded-xl border border-outline-variant group">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" src={PORTFOLIO_IMAGES[2]} alt="Portfolyo" />
            </div>
            <div className="col-span-1 row-span-1 relative overflow-hidden rounded-xl border border-outline-variant group">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" src={PORTFOLIO_IMAGES[3]} alt="Portfolyo" />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
