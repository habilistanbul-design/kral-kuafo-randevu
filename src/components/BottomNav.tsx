import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', icon: 'home', label: 'Ana Sayfa' },
  { to: '/randevular', icon: 'calendar_month', label: 'Randevular' },
  { to: '/profil', icon: 'person', label: 'Profil' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-5 py-3 bg-surface-container-lowest shadow-lg">
      {items.map(({ to, icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center transition-colors ${
              isActive
                ? 'text-primary font-bold scale-110'
                : 'text-on-secondary-fixed-variant hover:text-primary-fixed-dim'
            }`
          }
        >
          <span className="material-symbols-outlined" style={undefined}> {icon} </span>
          <span className="text-label-sm font-body text-[12px] leading-[16px] tracking-[0.03em] font-medium">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
