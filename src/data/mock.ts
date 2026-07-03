import type { Barber, Service, Appointment } from '../types'

const IMG_BASE = 'https://lh3.googleusercontent.com/aida-public'

export const barbers: Barber[] = [
  { id: 'b1', name: 'Ahmet Yılmaz', title: 'Usta Berber', image: `${IMG_BASE}/AB6AXuCqgMlPuQjanizhLYpYiF3Wx9VVvPReCOOzTuaIHO1uuPl7rLwxITRnzY2XUGpWYz8t-eu3_sVR05p8kLC8b1fWQPcDavAfH9-4e8jhuijTMbs5_nv3SPj6kXYgw2QF4cbpaysEFx-SttGinXJl_f4OHv2z5IDuskECvsFKHnvOYOy8lfFadJVZiJohvZvE3UKY4kNr35A5BQ1ZFl6Xv5Xh4O09iXxza79p6olwQRcRAiMoHopEMDTkfw`, rating: 4.9 },
  { id: 'b2', name: 'Caner Kaya', title: 'Stilist', image: `${IMG_BASE}/AB6AXuC1c5S80K6qIKXfP-UO4UvdA13If7PYJCnOWJEGFtjp_aXy3S6xlFN9HORW71THi8LVaGCkwQGSRB90walrZsxp1yEoK4v10Q17G3uUna5xloov_gEarbdyEzNQo7AxfEPJ-6NBYav-tna5R6zn_eHddsg6ds_lbROJ967Xg7ovEWh87AhLQv9mpJbRMNk1UEp_-EZtjm0nRzoWP6HMyw_3qnqN_80eSYsq-hDoOHKflUd1aP3VDlaZlg`, rating: 4.8 },
  { id: 'b3', name: 'Murat Demir', title: 'Sakal Uzmanı', image: `${IMG_BASE}/AB6AXuAseKA1CmixGWoCqyT-U3zE7CwNUljohBq_EjKv1jo7_EHP0DTA1Mfh6hiJZvoUZlXJ7mdVPKXm4K4B0p0s6vDZNqYovy_3U6JvFRZX77sANFf_txNRNoMQTAaZnCYHWvkw3ahfPCxy5JqB2dUjZr_HU5n6JntqovDeASeovrZBqQBOQMKEh1HLBHEEcPUHUDEC8pJwEarcgZxEzGkgEs1Pz996R7-SvVHRmw0meW7R2rTAG07pcii9BQ`, rating: 4.7 },
]

export const services: Service[] = [
  { id: 's1', name: 'Klasik Saç Kesimi', description: 'Stil Danışmanlığı Dahil', duration: '45 Dakika', price: 500 },
  { id: 's2', name: 'Kral Sakal Bakımı', description: 'Sıcak Havlu Masajı', duration: '30 Dakika', price: 350 },
  { id: 's3', name: 'Premium Paket', description: 'Saç + Sakal + Bakım', duration: '75 Dakika', price: 800 },
]

export const appointments: Appointment[] = [
  {
    id: 'a1',
    barberName: 'Ahmet Yılmaz',
    barberImage: `${IMG_BASE}/AB6AXuD5WcGmrWXJpraaKAt5sbNYLiIqD0gJfjBRI5PshqYON8XB4YViKrAEeJqZbrMLYURY9wCU8769jidhM11F4lQKIS4GUgyPDTWzwzgo3rjBHFfsvBno5_mjRhWrLQFQGmT0-JeSmljNiagdf6LEpmLskfguC8CirKX0noCasbt7jP1xgTiDgqy3qfI0t7-DV36JBoLtIZ_Fb-EitiUWhOwSYNDxYkBjGYrYJFj8iYdmaSMfMz6kwDi25g`,
    service: 'Saç Kesimi & Stil',
    date: '20 Mayıs 2024',
    time: '14:30',
    status: 'active',
    countdown: '1 Gün 5 Saat Kaldı',
  },
  {
    id: 'a2',
    barberName: 'Mehmet Demir',
    barberImage: `${IMG_BASE}/AB6AXuATS9KqJWLzhvu-GziSqf-L7XLgVUSmu5-_MS4sDUBmllZoRJpY6cqNl6doOyhQ0cnYkNxI8DRMpcATQ897pjfHVd8hbaJ0nMuzxHZtSWWSV4mdNNVhwyslAw1yeomCaFlTvKM6n5FRvR8og7M7jTEMQbqN0PVSNI3qXNLkjNCHoOLa_WOoubmsIE3E8i9Drg9vRSP37gIxIKXpBiAaIKKZiBojUZBe-vbTfJ1k6zGAROxgPSpmR_dSog`,
    service: 'Sakal Tıraşı & Bakım',
    date: '12 Mayıs 2024',
    time: '14:30',
    status: 'past',
  },
]

export const HERO_IMAGE = `${IMG_BASE}/AB6AXuBzpNtqz_4it2mN4YESsYh4kuE8ue1nq2vKx079_PJQbcOX8NWvnYuf-HeiyAawb6O9eiksmctUmQGcglOvOJyBIceA1YjadnoWuxlpRmXjK9FGpN5inA3YHz5z3ymbQY6SRhfK7jYh2onrQE-u3HYK9BrCZs-jSgPyq0TBZsNUhatV71_ZK3IXpl6hKacd83OYA1NK4ieXYU2MaE-lfMExDneFsiCAgsrkr9xSxSZGDvCa0yxq5W71-Q`

export const PROFILE_BG = `${IMG_BASE}/AB6AXuBwF8OiIt_wnM_XyYKQUuaFIu46kK2vGQ3Nc7iYiKlV9EVrh2X7hUtid9YVowQYHO_lMoSMdXd4qn5_sKNV1CGWkdw2SKp2J0HV_fAdQzzptao2BSo9UoBFYr9hs1ib4VPeHKKtSdNuTz3nzw0i4h85po8F33R03YxtNyFI_CQrylevh_ywE7EFkRKZs9uORyPF6RzeqqeMWSZ02uCxDYAkRQbHd3pV7o6TZGVRbboj5WMOKaYEr0U-kw`

export const PROFILE_AVATAR = `${IMG_BASE}/AB6AXuC8ZLggsM2WHLHtaL4k5SbFI-nFX_Yg2j-c68Aj23DHleyhtAJHgMJ2quiuJqosbmwnEJhzh7euXakZTUEQGXoC6MX_ZKufgGoo6KVsiJJ2d6tpb3sCszVRautmqpG88H51AbSfpKyEoixvuvMgwjlBZes1ICZfPivoSgOleL2DAJ65qdyRWrsbRg2FY8bp4tdEOUdwAvzXtMCoCD7m1mpTVGDONj7WAU6AR85Fs0PlrhXgLnSCAsGbq3heAKc7HiW7aIQAkCT7bmC_`

export const BARBER_PROFILE_AVATAR = `${IMG_BASE}/AB6AXuCYD8dkaT8lso66Bqy9NPwSUnM1IbQegBmHKaC58rIexcMQu0sdrjeT639EPtQq9ktbw9khC2MnaH4y_I6eJCV4h-YVVnWKrNU2NELcwcyj1B8rmLS836OSG4_XGb8gnCsFYYiJfeI3OSaGKpJDQ46dS82wcc7v6FWEPYAmdfXKh0UHN1xKRj8-mHIrOqx_Si7KDSMIPYr7_7pBIgLR06OAFHkIwnKUK3GBfQr0r38pkcqFbKujwG-PJA`

export const HERO_BARBERSHOP = `${IMG_BASE}/AB6AP1WRLskr9yOpn_aNDeUr3WSJHxavY0sff2s7Dhee554TuVpTQxVJqYRPIQ6QvLHP4IJzEI_xv1XaN85RAb8t0K5rifEhm4r8nN2EKMPcUugat12LkwRs70H2kIdk1kZQ_q7jDFkyiPvsmgRiFXYS9u6j8flAyp0O94gMWJoyDpEUHyxLpEPO_m_Yyj1E_vMFfUyj6-n_k0pStEHlF55fKPQdD4mpmVMFlfDbMCdaDguAtbGMb406rNGZ1qj_gvP`

export const PORTFOLIO_IMAGES = [
  `${IMG_BASE}/AB6AXuCZuT2mL-nMWCmZxmKlV_iok2vKzwH4mDlumv0r1nAvHmnmcVntCL7MrUxp2LL0kcXL96cPHMf_mupzMWaDl5rQDhnvtzwx-9Cx2dfEWom9zDQ9-DeULM55SiTBWmSA-qCOATokxG8I_QPhpnME-gBVyCfgZDqc0wqoyOTmjXMndOn7UI5RqRqNljXZWjfXctps4BiL5HYQSFuk1dHR2lciliBYDpQRKHti5vXMWLkieiGltn3I-T3J_g`,
  `${IMG_BASE}/AB6AXuB_k7QiMVN1teLsoJ11cwm-5suUFKGyR_16OJAl9zy7ipdEhp3hpYMRvofqBAofWhEWe4oJcjfajLrmGU2ELNi1dR4thZ4NEyqN30mTFw5jxiQW2TeMP6Y8ewpnWBVqpl3NHWSPu3oK8n0je7U01sVFNsLbMPzSyHkA44t1S4Zg57XvHxQiaMlDgaolQvfG_NPrwi6d4APtwFZiKHUsAbRjMHuTkG7JHdMjUJTWrPxq0LEmmgLGbJJiOw`,
  `${IMG_BASE}/AB6AXuA3dSTakl0oIWQJgUDWivQU-mymHSIETT7CmDtNaW1H6lC1Vnr_Zrvc8l6LVIFirE2kMXLiEAsaGKcVcjrPP6FWGew_L26lD0jiuHu5oT-lcYNCvyhH-OGgxKKA8W4lrMtvqxPh8Jmpz8ZWaYY9iQ5MXfI9CURzgExYqvRpBnAKTEthDEY3AIhVefMFB0j_oHsOJpoCBycK-CDixzdATp6Gg6ewm_Y4jO4-25ATK86QGY9jC-Fhm0MopQ`,
  `${IMG_BASE}/AB6AXuAYUIVttZpjeEB1s1tgAS6xXhkFKHT9GdLMMF-CzcbsLQe46HF7lQsi-boPwZBdNgg2JDIuobX3kIq2JUbICBtDRYjYLsmUn2D5ROgo1pn8fEgm2iHZgQbM3ZR2BiyAmLzn-8zMfA8H7Zse6edxxTEaQtger0IJqLeotYZttmfPPqcysCtNVAHgw907D5bFYUarp88XyLcKQ6lNkZbuCetQDnI6oV3lZOX1Zz3r22zO2e6cmdXVgkJglg`,
]
