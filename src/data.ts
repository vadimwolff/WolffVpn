import { Location, Feature } from './types';

export const locations: Location[] = [
  { id: 'nl-1', country: 'Нидерланды', city: 'Амстердам', flag: '🇳🇱', ping: 42, load: 35 },
  { id: 'de-1', country: 'Германия', city: 'Франкфурт', flag: '🇩🇪', ping: 55, load: 48 },
  { id: 'fi-1', country: 'Финляндия', city: 'Хельсинки', flag: '🇫🇮', ping: 35, load: 15 },
  { id: 'us-1', country: 'США', city: 'Нью-Йорк', flag: '🇺🇸', ping: 110, load: 22, isPremium: true },
  { id: 'uk-1', country: 'Великобритания', city: 'Лондон', flag: '🇬🇧', ping: 60, load: 18, isPremium: true },
  { id: 'jp-1', country: 'Япония', city: 'Токио', flag: '🇯🇵', ping: 145, load: 12, isPremium: true },
];

export const features: Feature[] = [
  {
    title: 'Стабильно работает в РФ',
    description: 'Используем современные stealth-протоколы (VLESS/Shadowsocks) для маскировки трафика и обхода ТСПУ.',
    icon: 'shield-check'
  },
  {
    title: 'Вечный Free-тариф',
    description: 'Базовые европейские серверы доступны абсолютно бесплатно навсегда. Без лимитов по трафику.',
    icon: 'infinity'
  },
  {
    title: 'Скорость без границ',
    description: 'Гигабитные каналы для комфортного просмотра видео в 4K. Выделенные серверы для пользователей PRO.',
    icon: 'zap'
  },
  {
    title: 'Без логов',
    description: 'Мы не собираем, не храним и не передаем историю браузера и IP-адреса третьим лицам. Регулярный независимый аудит.',
    icon: 'eye-off'
  }
];
