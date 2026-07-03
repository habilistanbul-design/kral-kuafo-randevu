import { useState } from 'react'
import { BARBER_PROFILE_AVATAR, appointments } from '../data/mock'
import GoldThread from '../components/GoldThread'

export default function Appointments() {
  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active')

  const activeAppointments = appointments.filter(a => a.status === 'active')
  const pastAppointments = appointments.filter(a => a.status === 'past')

  return (
    <div className="bg-surface text-on-surface min-h-screen font-body">
      <header className="w-full top-0 sticky bg-surface z-50 border-b border-outline-variant flex items-center justify-between px-5 h-16">
        <div className="flex items-center">
          <span className="material-symbols-outlined text-primary cursor-pointer">menu</span>
        </div>
        <h1 className="font-headline text-[36px] leading-[44px] font-bold tracking-widest text-primary">KRAL</h1>
        <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/20">
          <img className="w-full h-full object-cover" src={BARBER_PROFILE_AVATAR} alt="Profil" />
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-5 pt-8 pb-32">
        <div className="mb-8">
          <h2 className="font-headline text-[32px] leading-[40px] font-semibold text-primary mb-2">Randevularım</h2>
          <GoldThread className="w-24" />
        </div>

        <div className="flex border-b border-outline-variant/30 mb-8">
          <button
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-4 text-[14px] font-semibold transition-all ${
              activeTab === 'active'
                ? 'border-b-2 border-primary-container text-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Aktif Randevular
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`flex-1 py-4 text-[14px] font-semibold transition-all ${
              activeTab === 'past'
                ? 'border-b-2 border-primary-container text-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Geçmiş Randevular
          </button>
        </div>

        {activeTab === 'active' && (
          <div className="space-y-6">
            {activeAppointments.map(apt => (
              <div key={apt.id} className="bg-surface-container-lowest rounded-lg p-6 luxury-shadow border border-outline-variant/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 bg-primary/5 rounded-bl-xl">
                  <span className="text-primary text-[12px] font-medium uppercase tracking-wider">Gelecek</span>
                </div>
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-surface-container border border-outline-variant">
                    <img className="w-full h-full object-cover" src={apt.barberImage} alt={apt.barberName} />
                  </div>
                  <div>
                    <h3 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">{apt.barberName}</h3>
                    <p className="text-on-surface-variant font-body text-[16px] leading-[24px]">{apt.service}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-3 text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary-container">calendar_today</span>
                    <span className="text-[14px] font-semibold text-label-md">{apt.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary-container">schedule</span>
                    <span className="text-[14px] font-semibold text-label-md">{apt.time}</span>
                  </div>
                </div>
                {apt.countdown && (
                  <div className="bg-primary-container/5 rounded-full px-4 py-2 flex items-center justify-center gap-2 mb-8">
                    <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>timer</span>
                    <span className="text-primary text-[14px] font-semibold">{apt.countdown}</span>
                  </div>
                )}
                <div className="flex gap-4">
                  <button className="flex-1 py-3 border border-on-surface text-on-surface text-[14px] font-semibold hover:bg-on-surface hover:text-surface transition-all uppercase tracking-widest">
                    İptal Et
                  </button>
                  <button className="flex-1 py-3 bg-primary-container text-on-primary-container text-[14px] font-semibold hover:opacity-90 transition-all uppercase tracking-widest">
                    Ertele
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'past' && (
          <div className="space-y-6">
            {pastAppointments.map(apt => (
              <div key={apt.id} className="bg-surface-container-lowest rounded-lg p-6 border border-outline-variant/10 opacity-80">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container">
                      <img className="w-full h-full object-cover" src={apt.barberImage} alt={apt.barberName} />
                    </div>
                    <div>
                      <h3 className="text-[14px] font-semibold text-on-surface">{apt.barberName}</h3>
                      <p className="text-on-surface-variant text-xs">{apt.service}</p>
                    </div>
                  </div>
                  <span className="text-on-surface-variant text-[12px] font-medium">{apt.date}</span>
                </div>
                <div className="flex items-center gap-1 mb-4">
                  <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
