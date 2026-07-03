import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { barbers, services } from '../data/mock'
import GoldThread from '../components/GoldThread'

function generateTimeSlots() {
  const slots = []
  const times = ['10:00', '10:30', '11:00', '11:30', '12:00', '13:30', '14:00', '14:30', '15:00']
  for (const t of times) {
    slots.push({ time: t, available: t !== '12:00' })
  }
  return slots
}

const CALENDAR_DAYS = [
  { day: 25, dim: true }, { day: 26, dim: true }, { day: 27, dim: true }, { day: 28, dim: true },
  { day: 29, dim: true }, { day: 30, dim: true }, { day: 1 }, { day: 2 },
  { day: 3 }, { day: 4, selected: true }, { day: 5 }, { day: 6 },
  { day: 7 }, { day: 8 }, { day: 9 }, { day: 10 },
  { day: 11 }, { day: 12 }, { day: 13 }, { day: 14 },
  { day: 15 }, { day: 16 }, { day: 17 }, { day: 18 },
  { day: 19 }, { day: 20 }, { day: 21 }, { day: 22 },
  { day: 23 }, { day: 24 }, { day: 25 }, { day: 26 },
  { day: 27 }, { day: 28 }, { day: 29 }, { day: 30 },
  { day: 31 },
]

export default function Booking() {
  const [selectedBarber, setSelectedBarber] = useState('b1')
  const [selectedService, setSelectedService] = useState('s1')
  const [selectedTime, setSelectedTime] = useState('10:00')
  const [note, setNote] = useState('')
  const [toastVisible, setToastVisible] = useState(false)

  const timeSlots = useMemo(() => generateTimeSlots(), [])

  const handleConfirm = () => {
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3000)
  }

  return (
    <div className="bg-surface font-body text-on-surface overflow-x-hidden">
      <header className="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-sm border-b border-outline-variant/30 h-16 flex items-center px-5 md:px-16">
        <div className="flex items-center w-full max-w-[1280px] mx-auto">
          <Link to="/" className="p-2 -ml-2 text-primary active:opacity-70 transition-opacity no-underline">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <h1 className="ml-4 font-headline text-[24px] leading-[32px] font-semibold text-on-surface">Randevu Al</h1>
        </div>
      </header>

      <main className="pt-24 max-w-[1280px] mx-auto px-5 md:px-16 pb-48">
        <section className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <div>
              <span className="text-primary text-[14px] font-semibold uppercase tracking-widest block mb-2">Adım 1</span>
              <h2 className="font-headline text-[32px] leading-[40px] font-semibold">Berberinizi Seçin</h2>
            </div>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            {barbers.map(barber => (
              <div
                key={barber.id}
                onClick={() => setSelectedBarber(barber.id)}
                className={`flex-shrink-0 w-40 p-4 bg-surface-container-lowest rounded-xl border cursor-pointer shadow-sm transition-all duration-300 ${
                  selectedBarber === barber.id
                    ? 'border-primary-container bg-primary/5 -translate-y-0.5'
                    : 'border-outline-variant/20 hover:border-primary-container/50'
                }`}
              >
                <div className="relative w-full aspect-square mb-3 rounded-lg overflow-hidden border border-outline-variant/10">
                  <img className="w-full h-full object-cover" src={barber.image} alt={barber.name} />
                </div>
                <p className="text-[14px] font-semibold text-center text-on-surface">{barber.name}</p>
                <p className="text-[12px] font-medium text-center text-secondary">{barber.title}</p>
              </div>
            ))}
          </div>
        </section>

        <GoldThread className="mb-12 opacity-30" />

        <section className="mb-12">
          <div className="mb-6">
            <span className="text-primary text-[14px] font-semibold uppercase tracking-widest block mb-2">Adım 2</span>
            <h2 className="font-headline text-[32px] leading-[40px] font-semibold">Hizmet Seçimi</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map(service => (
              <div
                key={service.id}
                onClick={() => setSelectedService(service.id)}
                className={`p-5 bg-surface-container-lowest rounded-xl border cursor-pointer flex justify-between items-center transition-all duration-300 ${
                  selectedService === service.id
                    ? 'border-primary-container bg-primary/5 -translate-y-0.5'
                    : 'border-outline-variant/20 hover:border-primary-container/50'
                }`}
              >
                <div>
                  <h3 className="text-[14px] font-semibold text-lg text-on-surface mb-1">{service.name}</h3>
                  <p className="text-[12px] font-medium text-secondary">{service.duration} • {service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <section>
            <div className="mb-6">
              <span className="text-primary text-[14px] font-semibold uppercase tracking-widest block mb-2">Adım 3</span>
              <h2 className="font-headline text-[32px] leading-[40px] font-semibold">Tarih Seçin</h2>
            </div>
            <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/20 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-[14px] font-semibold text-lg">Ekim 2023</h3>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-surface-container rounded-lg transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
                  <button className="p-2 hover:bg-surface-container rounded-lg transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map(d => (
                  <div key={d} className="text-center text-[12px] font-medium text-secondary py-2">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {CALENDAR_DAYS.map((cell, i) => (
                  <div
                    key={i}
                    className={`aspect-square flex items-center justify-center rounded-lg text-[14px] font-medium ${
                      cell.dim
                        ? 'text-secondary/30'
                        : cell.selected
                        ? 'bg-primary text-on-primary shadow-md'
                        : 'cursor-pointer hover:bg-primary/10'
                    }`}
                  >
                    {cell.day}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <div className="mb-6">
              <span className="text-primary text-[14px] font-semibold uppercase tracking-widest block mb-2">Adım 4</span>
              <h2 className="font-headline text-[32px] leading-[40px] font-semibold">Saat Seçin</h2>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {timeSlots.map(slot => (
                <button
                  key={slot.time}
                  disabled={!slot.available}
                  onClick={() => setSelectedTime(slot.time)}
                  className={`py-3 rounded-lg text-[14px] font-semibold transition-all ${
                    !slot.available
                      ? 'border border-outline-variant/10 text-secondary/30 cursor-not-allowed bg-surface-container'
                      : selectedTime === slot.time
                      ? 'bg-primary/10 border border-primary text-on-surface'
                      : 'border border-outline-variant/20 hover:border-primary'
                  }`}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </section>
        </div>

        <section className="mb-12">
          <div className="mb-6">
            <span className="text-primary text-[14px] font-semibold uppercase tracking-widest block mb-2">Adım 5</span>
            <h2 className="font-headline text-[32px] leading-[40px] font-semibold">Not Ekle (Opsiyonel)</h2>
          </div>
          <textarea
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Örn: Saç kesiminde yanlar biraz daha kısa olsun..."
            rows={4}
            className="w-full bg-surface-container-lowest border-0 border-b border-outline focus:border-primary-container p-4 font-body text-[16px] transition-all resize-none rounded-t-lg"
          />
        </section>
      </main>

      <div className="fixed w-full bg-surface/95 backdrop-blur-md border-t border-outline-variant/20 py-4 px-5 md:px-16 z-50 bottom-16">
        <div className="max-w-[1280px] mx-auto flex justify-center">
          <button
            onClick={handleConfirm}
            className="w-full sm:w-auto bg-primary-container text-on-primary-container px-12 py-4 rounded-xl text-[14px] font-semibold text-lg hover:brightness-110 active:scale-[0.98] transition-all shadow-lg flex items-center justify-center gap-2"
          >
            Randevuyu Onayla
            <span className="material-symbols-outlined">check_circle</span>
          </button>
        </div>
      </div>

      <div className={`fixed top-20 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-6 py-3 rounded-full text-[14px] font-semibold shadow-2xl transition-opacity duration-300 pointer-events-none z-[60] ${toastVisible ? 'opacity-100' : 'opacity-0'}`}>
        Randevunuz başarıyla oluşturuldu!
      </div>

      <nav className="fixed bottom-0 left-0 w-full bg-surface/95 backdrop-blur-md border-t border-outline-variant/20 px-5 md:px-16 z-[60]">
        <div className="max-w-[1280px] mx-auto flex justify-between items-center h-16">
          <Link to="/" className="flex flex-col items-center gap-1 text-secondary hover:text-primary transition-colors px-2 no-underline">
            <span className="material-symbols-outlined">home</span>
            <span className="text-[12px] font-medium">Ana Sayfa</span>
          </Link>
          <Link to="/randevu-al" className="flex flex-col items-center gap-1 text-secondary hover:text-primary transition-colors px-2 no-underline">
            <span className="material-symbols-outlined">content_cut</span>
            <span className="text-[12px] font-medium">Hizmetler</span>
          </Link>
          <Link to="/randevular" className="flex flex-col items-center gap-1 text-primary transition-colors px-2 no-underline">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
            <span className="text-[12px] font-medium">Randevular</span>
          </Link>
          <Link to="/profil" className="flex flex-col items-center gap-1 text-secondary hover:text-primary transition-colors px-2 no-underline">
            <span className="material-symbols-outlined">person</span>
            <span className="text-[12px] font-medium">Profil</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
