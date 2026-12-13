import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { createLead, createTender, getProjects, getServices, getTenders } from './api'
import type { Project, Service, Tender } from './types'

const money = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })
const formatPrice = (value: number) => `${money.format(value)} ₽`

function Arrow() { return <span aria-hidden="true" className="arrow">↗</span> }

function App() {
  const [services, setServices] = useState<Service[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [tenders, setTenders] = useState<Tender[]>([])
  const [serviceFilter, setServiceFilter] = useState('Все')
  const [tenderFilter, setTenderFilter] = useState('Все')
  const [leadStatus, setLeadStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [tenderStatus, setTenderStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  useEffect(() => { Promise.all([getServices(), getProjects(), getTenders()]).then(([s, p, t]) => { setServices(s); setProjects(p); setTenders(t) }) }, [])

  const categories = useMemo(() => ['Все', ...new Set(services.map(service => service.category))], [services])
  const filteredServices = services.filter(service => serviceFilter === 'Все' || service.category === serviceFilter)
  const filteredTenders = tenders.filter(tender => tenderFilter === 'Все' || tender.propertyType === tenderFilter)

  async function handleLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = event.currentTarget; setLeadStatus('sending')
    const data = new FormData(event.currentTarget)
    try { await createLead({ name: String(data.get('name')), phone: String(data.get('phone')), email: String(data.get('email') || ''), serviceType: String(data.get('serviceType')), message: String(data.get('message') || '') }); setLeadStatus('success'); form.reset() } catch { setLeadStatus('error') }
  }

  async function handleTender(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = event.currentTarget; setTenderStatus('sending')
    const data = new FormData(event.currentTarget)
    try {
      await createTender({ title: String(data.get('title')), category: String(data.get('category')), propertyType: String(data.get('propertyType')), location: String(data.get('location')), area: String(data.get('area')), budgetFrom: Number(data.get('budgetFrom')), budgetTo: Number(data.get('budgetTo')), description: String(data.get('description')), deadline: String(data.get('deadline')) })
      setTenderStatus('success'); form.reset()
    } catch { setTenderStatus('error') }
  }

  return <>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="РемонтДом — на главную"><span className="brand-mark">р</span><span>ремонт<span className="brand-muted">дом</span></span></a>
      <nav className="desktop-nav" aria-label="Основная навигация"><a href="#services">Услуги</a><a href="#projects">Проекты</a><a href="#tenders">Тендеры</a><a href="#about">О нас</a></nav>
      <a className="header-phone" href="tel:+74951234567">+7 495 123-45-67 <Arrow /></a>
    </header>

    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy"><div className="eyebrow"><span className="dot" /> Ремонт с человеческим лицом</div><h1>Пространство,<br /><em>в которое</em> хочется<br />возвращаться</h1><p>Ремонтируем квартиры и дома под ключ. Бережно относимся к вашему времени, бюджету и будущим воспоминаниям.</p><div className="hero-actions"><a className="button button-dark" href="#estimate">Рассчитать проект <Arrow /></a><a className="text-link" href="#projects">Смотреть проекты <Arrow /></a></div></div>
        <div className="hero-visual"><div className="hero-image" role="img" aria-label="Светлая гостиная после ремонта" /><div className="floating-note"><span className="note-icon">✦</span><span><b>4,9 / 5</b><small>средняя оценка клиентов</small></span></div><div className="vertical-label">DESIGNED FOR LIVING</div></div>
      </section>

      <section className="stats section-wrap"><div><strong>8</strong><span>лет создаём<br />пространства</span></div><div><strong>240+</strong><span>проектов<br />сдано</span></div><div><strong>4,9</strong><span>средняя<br />оценка</span></div><div className="stats-note">Каждый проект<br /><em>начинается с диалога.</em></div></section>

      <section className="services-section section-wrap" id="services"><div className="section-heading"><div><span className="kicker">01 / что мы делаем</span><h2>Ремонт, который<br /><em>собран целиком</em></h2></div><p>От первой идеи до последнего светильника — одна команда, прозрачный процесс и внимание к деталям.</p></div><div className="filter-row" role="tablist" aria-label="Категории услуг">{categories.map(category => <button key={category} className={serviceFilter === category ? 'filter active' : 'filter'} onClick={() => setServiceFilter(category)}>{category}</button>)}</div><div className="service-grid">{filteredServices.map((service, index) => <article className={`service-card ${index === 0 ? 'featured-card' : ''}`} key={service.id}><div className="service-top"><span className="service-number">0{index + 1}</span><span className="service-icon">{service.icon}</span></div><h3>{service.title}</h3><p>{service.description}</p><div className="service-meta"><span>от {formatPrice(service.priceFrom)}</span><span>{service.duration}</span></div><a className="round-link" href="#estimate" aria-label={`Узнать о направлении: ${service.title}`}><Arrow /></a></article>)}</div></section>

      <section className="projects-section section-wrap" id="projects"><div className="section-heading"><div><span className="kicker">02 / наши проекты</span><h2>Места, где<br /><em>живут истории</em></h2></div><a className="text-link" href="#tenders">Все проекты <Arrow /></a></div><div className="project-grid">{projects.map((project, index) => <article className={`project-card project-${index + 1}`} key={project.id}><div className="project-image" style={{ backgroundImage: `linear-gradient(180deg, transparent 45%, rgba(24, 31, 28, .72)), url(${project.imageUrl})` }} /><div className="project-overlay"><span className="project-category">{project.category} · {project.area}</span><h3>{project.title}</h3><div className="project-details"><span>{project.location}</span><span>{project.duration}</span></div></div></article>)}</div></section>

      <section className="process-section" id="about"><div className="section-wrap"><div className="section-heading light"><div><span className="kicker">03 / как мы работаем</span><h2>Спокойный процесс.<br /><em>Красивый результат.</em></h2></div><p>Вы всегда понимаете, что происходит сейчас, сколько это стоит и какой следующий шаг.</p></div><div className="process-grid"><div><span>01</span><h3>Знакомимся</h3><p>Обсуждаем задачу, смотрим объект и честно считаем бюджет.</p></div><div><span>02</span><h3>Проектируем</h3><p>Находим образ пространства и превращаем его в понятный план.</p></div><div><span>03</span><h3>Реализуем</h3><p>Координируем команду, бережём сроки и держим вас в курсе.</p></div></div></div></section>

      <section className="tender-section section-wrap" id="tenders"><div className="section-heading"><div><span className="kicker">04 / открытые тендеры</span><h2>Найдите команду<br /><em>для своего проекта</em></h2></div><p>Разместите задачу — проверенные подрядчики пришлют предложения и сроки.</p></div><div className="filter-row"><button className={tenderFilter === 'Все' ? 'filter active' : 'filter'} onClick={() => setTenderFilter('Все')}>Все объекты</button><button className={tenderFilter === 'Квартира' ? 'filter active' : 'filter'} onClick={() => setTenderFilter('Квартира')}>Квартиры</button><button className={tenderFilter === 'Дом' ? 'filter active' : 'filter'} onClick={() => setTenderFilter('Дом')}>Дома</button></div><div className="tender-list">{filteredTenders.map(tender => <article className="tender-row" key={tender.id}><div className="tender-type">{tender.propertyType}<span>{tender.area}</span></div><div className="tender-title"><h3>{tender.title}</h3><p>{tender.location} · {tender.category}</p></div><div className="tender-budget"><span>бюджет</span><b>{formatPrice(tender.budgetFrom)} — {formatPrice(tender.budgetTo)}</b></div><div className="tender-deadline"><span>до {new Date(tender.deadline).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short' })}</span><small>{tender.bidCount} откликов</small></div><button className="round-link" onClick={() => document.getElementById('tender-form')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Откликнуться на тендер"><Arrow /></button></article>)}</div><a className="button button-outline" href="#tender-form">Разместить свой тендер <Arrow /></a></section>

      <section className="estimate-section section-wrap" id="estimate"><div className="estimate-copy"><span className="kicker">05 / начнём с разговора</span><h2>Расскажите,<br /><em>что задумали</em></h2><p>Оставьте контакты — перезвоним в течение рабочего дня, зададим правильные вопросы и подготовим первые ориентиры по бюджету.</p><div className="contact-note"><span className="contact-avatar">А</span><span><b>Анна, руководитель проектов</b><small>Отвечает лично · пн–пт, 9:00–19:00</small></span></div></div><form className="lead-form" onSubmit={handleLead}><label>Ваше имя<input name="name" placeholder="Как к вам обращаться?" required /></label><label>Телефон<input name="phone" placeholder="+7 900 000-00-00" required /></label><label>Email <span>(необязательно)</span><input name="email" type="email" placeholder="you@example.ru" /></label><label>Что будем делать<select name="serviceType" defaultValue="Ремонт под ключ"><option>Ремонт под ключ</option><option>Дизайн-проект</option><option>Ремонт дома</option><option>Пока не знаю</option></select></label><label>Расскажите о проекте <span>(необязательно)</span><textarea name="message" rows={3} placeholder="Площадь, адрес, пожелания…" /></label><button className="button button-dark button-wide" disabled={leadStatus === 'sending'}>{leadStatus === 'sending' ? 'Отправляем…' : 'Отправить заявку'} <Arrow /></button>{leadStatus === 'success' && <p className="form-message success">Спасибо! Мы свяжемся с вами в течение рабочего дня.</p>}{leadStatus === 'error' && <p className="form-message error">Не получилось отправить. Попробуйте ещё раз.</p>}</form></section>

      <section className="tender-form-section section-wrap" id="tender-form"><div className="section-heading"><div><span className="kicker">06 / для заказчиков</span><h2>Опишите задачу —<br /><em>мы найдём решения</em></h2></div><p>Ваш тендер увидят команды, которые подходят по специализации, географии и масштабу.</p></div><form className="tender-form" onSubmit={handleTender}><label>Название проекта<input name="title" placeholder="Например, ремонт квартиры 72 м²" required /></label><label>Категория<select name="category" defaultValue="Комплексный ремонт"><option>Комплексный ремонт</option><option>Дизайн</option><option>Отделка</option><option>Загородные дома</option></select></label><label>Тип объекта<select name="propertyType" defaultValue="Квартира"><option>Квартира</option><option>Дом</option></select></label><label>Город / район<input name="location" placeholder="Москва, район…" required /></label><label>Площадь<input name="area" placeholder="72 м²" required /></label><label>Бюджет от<input name="budgetFrom" type="number" min="0" placeholder="950000" required /></label><label>Бюджет до<input name="budgetTo" type="number" min="0" placeholder="1350000" required /></label><label>Принимаем отклики до<input name="deadline" type="date" required /></label><label className="wide-field">О задаче<textarea name="description" rows={4} placeholder="Что нужно сделать, какие материалы уже выбраны…" required /></label><button className="button button-terra" disabled={tenderStatus === 'sending'}>{tenderStatus === 'sending' ? 'Публикуем…' : 'Опубликовать тендер'} <Arrow /></button>{tenderStatus === 'success' && <p className="form-message success">Тендер опубликован. Подрядчики уже могут отправлять отклики.</p>}{tenderStatus === 'error' && <p className="form-message error">Проверьте поля и попробуйте ещё раз.</p>}</form></section>
    </main>
    <footer className="footer"><div className="section-wrap footer-grid"><div><a className="brand footer-brand" href="#top"><span className="brand-mark">р</span><span>ремонт<span className="brand-muted">дом</span></span></a><p>Создаём пространства,<br />в которые хочется возвращаться.</p></div><div><span className="footer-label">Навигация</span><a href="#services">Услуги</a><a href="#projects">Проекты</a><a href="#tenders">Тендеры</a></div><div><span className="footer-label">Связаться</span><a href="tel:+74951234567">+7 495 123-45-67</a><a href="mailto:hello@remontdom.ru">hello@remontdom.ru</a></div><div className="footer-year">© 2026<br />ремонтдом</div></div></footer>
  </>
}

export default App
