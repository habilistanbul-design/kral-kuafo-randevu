export interface Barber {
  id: string
  name: string
  title: string
  image: string
  rating: number
}

export interface Service {
  id: string
  name: string
  description: string
  duration: string
  price: number
}

export interface Appointment {
  id: string
  barberName: string
  barberImage: string
  service: string
  date: string
  time: string
  status: 'active' | 'past'
  countdown?: string
}

export interface BookingForm {
  barberId: string
  serviceId: string
  date: string
  time: string
  note: string
}
