import type { Project, Service, Tender } from '../types'

export const demoServices: Service[] = [
  { id: '1', slug: 'full-renovation', title: 'Ремонт под ключ', category: 'Комплексный ремонт', description: 'Берём на себя всё: от черновых работ и инженерии до света, мебели и финальной уборки.', priceFrom: 24500, duration: 'от 8 недель', icon: '↗', featured: true },
  { id: '2', slug: 'design-project', title: 'Дизайн-проект', category: 'Дизайн', description: 'Планировки, 3D-визуализации, подбор материалов и понятная смета без сюрпризов.', priceFrom: 1800, duration: 'от 3 недель', icon: '✳', featured: true },
  { id: '3', slug: 'bathroom', title: 'Ванная комната', category: 'Отделка', description: 'Гидроизоляция, плитка, сантехника и тёплый пол — соберём всё в один аккуратный проект.', priceFrom: 78000, duration: 'от 3 недель', icon: '⌁', featured: true },
  { id: '4', slug: 'kitchen', title: 'Кухня и гостиная', category: 'Отделка', description: 'Сделаем пространство удобным для жизни, встреч и ежедневных маленьких ритуалов.', priceFrom: 115000, duration: 'от 4 недель', icon: '□', featured: false },
  { id: '5', slug: 'house-renovation', title: 'Ремонт дома', category: 'Загородные дома', description: 'Тепло, инженерные системы, фасад и интерьер — координируем работы на объекте целиком.', priceFrom: 640000, duration: 'от 12 недель', icon: '⌂', featured: true },
  { id: '6', slug: 'finishing', title: 'Чистовая отделка', category: 'Отделка', description: 'Стены, пол, двери и свет в единой концепции — можно заезжать сразу после сдачи.', priceFrom: 9200, duration: 'от 4 недель', icon: '✦', featured: false },
]

export const demoProjects: Project[] = [
  { id: '1', title: 'Тихая квартира на Патриарших', category: 'Квартира', location: 'Москва, 2024', area: '86 м²', duration: '11 недель', imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85', description: 'Светлый интерьер с натуральным дубом и мягкими графичными акцентами.', featured: true },
  { id: '2', title: 'Дом в сосновом лесу', category: 'Дом', location: 'Истринский район, 2023', area: '178 м²', duration: '18 недель', imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85', description: 'Тёплый семейный дом, где архитектура работает вместе с ландшафтом.', featured: true },
  { id: '3', title: 'Квартира для большой семьи', category: 'Квартира', location: 'Химки, 2024', area: '124 м²', duration: '14 недель', imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85', description: 'Функциональные зоны, много хранения и спокойная цветовая гамма.', featured: false },
]

export const demoTenders: Tender[] = [
  { id: '1', title: 'Ремонт двушки с объединением кухни и гостиной', category: 'Комплексный ремонт', propertyType: 'Квартира', location: 'Москва, Сокол', area: '72 м²', budgetFrom: 950000, budgetTo: 1350000, description: 'Нужен полный ремонт с дизайн-проектом, переносом электрики и тёплым полом в санузле.', deadline: '2026-12-31', status: 'Open', createdAt: '2026-12-10', bidCount: 4 },
  { id: '2', title: 'Отделка загородного дома под ключ', category: 'Загородные дома', propertyType: 'Дом', location: 'Московская область, Истра', area: '146 м²', budgetFrom: 2800000, budgetTo: 3600000, description: 'Чистовая отделка, инженерия и благоустройство террасы. Материалы уже выбраны.', deadline: '2027-01-06', status: 'Open', createdAt: '2026-12-07', bidCount: 7 },
]
