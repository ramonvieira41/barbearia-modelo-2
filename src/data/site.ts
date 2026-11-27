import type { LucideIcon } from 'lucide-react';
import {
  Scissors,
  Sparkles,
  Flame,
  Eye,
  Feather,
  Droplets,
  Users,
  Award,
  Clock,
  Zap,
} from 'lucide-react';

export interface NavLink {
  href: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
}

export interface Service {
  num: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  icon: LucideIcon;
}

export interface ScheduleDay {
  day: string;
  hours: string;
  weekdays: readonly number[];
  opensAtMinutes?: number;
  closesAtMinutes?: number;
}

export const NAV_LINKS: NavLink[] = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#localizacao', label: 'Localização' },
];

export const HERO_MARQUEE_ITEMS: string[] = [
  'Cabelo',
  'Barba',
  'Bigode',
  'Sobrancelha',
  'Pigmentação',
  'Hidratação',
];

export const FOOTER_MARQUEE_ITEMS: string[] = [
  'Agende seu corte',
  'Navalha.Co',
  'Estilo é precisão',
  'Desde 2015',
];

export const STATS: Stat[] = [
  { value: '+12K', label: 'Clientes atendidos', icon: Users },
  { value: '11', label: 'Anos de estrada', icon: Award },
  { value: '45min', label: 'Média por serviço', icon: Clock },
  { value: '5★', label: 'Avaliação Google', icon: Zap },
];

export const SERVICES: Service[] = [
  {
    num: '01',
    name: 'Corte Masculino',
    description:
      'Tesoura ou máquina, do clássico ao degradê, com acabamento na navalha.',
    price: 'R$ 55',
    duration: '45 min',
    icon: Scissors,
  },
  {
    num: '02',
    name: 'Barba Terapia',
    description: 'Toalha quente, óleos e navalha. O ritual completo da barba perfeita.',
    price: 'R$ 45',
    duration: '30 min',
    icon: Flame,
  },
  {
    num: '03',
    name: 'Combo Cabelo + Barba',
    description: 'O pacote completo. Saia renovado de cima a baixo com desconto.',
    price: 'R$ 90',
    duration: '1h 15',
    icon: Sparkles,
  },
  {
    num: '04',
    name: 'Sobrancelha',
    description: 'Design na régua, discreto e no seu estilo. Sem exageros.',
    price: 'R$ 20',
    duration: '15 min',
    icon: Eye,
  },
  {
    num: '05',
    name: 'Hidratação',
    description: 'Reposição de nutrientes para cabelos expostos ao sol ou química.',
    price: 'R$ 40',
    duration: '25 min',
    icon: Droplets,
  },
  {
    num: '06',
    name: 'Pigmentação',
    description: 'Cobertura de falhas e disfarce de fios brancos com efeito natural.',
    price: 'R$ 50',
    duration: '30 min',
    icon: Feather,
  },
];

export const SCHEDULE: ScheduleDay[] = [
  { day: 'Segunda', hours: 'Fechado', weekdays: [1] },
  {
    day: 'Ter — Sex',
    hours: '09:30 — 19:00',
    weekdays: [2, 3, 4, 5],
    opensAtMinutes: 9 * 60 + 30,
    closesAtMinutes: 19 * 60,
  },
  {
    day: 'Sábado',
    hours: '08:00 — 18:00',
    weekdays: [6],
    opensAtMinutes: 8 * 60,
    closesAtMinutes: 18 * 60,
  },
  { day: 'Domingo', hours: 'Fechado', weekdays: [0] },
];

export function isBusinessOpen(date: Date): boolean {
  const dateParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const weekday = dateParts.find((part) => part.type === 'weekday')?.value;
  const hour = dateParts.find((part) => part.type === 'hour')?.value;
  const minute = dateParts.find((part) => part.type === 'minute')?.value;
  const weekdayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(
    weekday ?? ''
  );

  if (weekdayIndex < 0 || hour === undefined || minute === undefined) return false;

  const minutesSinceMidnight = Number(hour) * 60 + Number(minute);

  return SCHEDULE.some(
    ({ weekdays, opensAtMinutes, closesAtMinutes }) =>
      weekdays.includes(weekdayIndex) &&
      opensAtMinutes !== undefined &&
      closesAtMinutes !== undefined &&
      minutesSinceMidnight >= opensAtMinutes &&
      minutesSinceMidnight < closesAtMinutes
  );
}

export const CONTACT = {
  address: 'Rua da Navalha, 87',
  phone: '(11) 98765-4321',
  phoneHref: 'tel:+5511987654321',
  whatsappUrl: 'https://wa.me/5511987654321',
  phoneDetail: 'Agendamento por WhatsApp e Instagram',
  instagram: '@navalha.co',
  instagramUrl: 'https://www.instagram.com/navalha.co/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua%20da%20Navalha%2C%2087%2C%20S%C3%A3o%20Paulo%2C%20SP',
} as const;
