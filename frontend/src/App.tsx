import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { createLead, createTender, getProjects, getServices, getTenders } from './api'
import type { Project, Service, Tender } from './types'

const money = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })
const formatPrice = (value: number) => `${money.format(value)} ₽`
const formatDate = (value: string) => new Date(value).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short' })
type View = 'home' | 'services' | 'projects' | 'process' | 'tenders' | 'estimate' | 'tender-form'
const localProjectImages = ['/images/city-apartments.webp', '/images/brick-residence.jpg', '/images/brick-quarter.jpg']
const viewFromHash = (): View => {
  const value = window.location.hash.replace('#', '') as View
  return ['services', 'projects', 'process', 'tenders', 'estimate', 'tender-form'].includes(value) ? value : 'home'
}

function Arrow() { return <span aria-hidden="true" className="arrow">↗</span> }

function SectionLabel({ index, children, light = false }: { index: string; children: string; light?: boolean }) {
  return <div className={`section-label ${light ? 'section-label-light' : ''}`}><span>{index}</span><i />{children}</div>
}

function App() {
  const [services, setServices] = useState<Service[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [tenders, setTenders] = useState<Tender[]>([])
  const [serviceFilter, setServiceFilter] = useState('Все')
  const [tenderFilter, setTenderFilter] = useState('Все')
  const [leadStatus, setLeadStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [tenderStatus, setTenderStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [activeProject, setActiveProject] = useState(0)
  const [activeSystem, setActiveSystem] = useState(0)
  const [activeView, setActiveView] = useState<View>(viewFromHash)

  useEffect(() => {
    const syncView = () => { setActiveView(viewFromHash()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', syncView)
    return () => window.removeEventListener('hashchange', syncView)
  }, [])

  useEffect(() => {
    Promise.all([getServices(), getProjects(), getTenders()]).then(([loadedServices, loadedProjects, loadedTenders]) => {
      setServices(loadedServices)
      setProjects(loadedProjects)
      setTenders(loadedTenders)
    })
  }, [])

  const serviceCategories = useMemo(() => ['Все', ...new Set(services.map(service => service.category))], [services])
  const filteredServices = services.filter(service => serviceFilter === 'Все' || service.category === serviceFilter)
  const filteredTenders = tenders.filter(tender => tenderFilter === 'Все' || tender.propertyType === tenderFilter)
  const heroProject = projects[activeProject] ?? projects[0]
  const heroProjectImage = localProjectImages[activeProject] ?? heroProject?.imageUrl

  async function handleLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setLeadStatus('sending')
    try {
      await createLead({ name: String(data.get('name')), phone: String(data.get('phone')), email: String(data.get('email') || ''), serviceType: String(data.get('serviceType')), message: String(data.get('message') || '') })
      setLeadStatus('success')
      form.reset()
    } catch { setLeadStatus('error') }
  }

  async function handleTender(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setTenderStatus('sending')
    try {
      await createTender({ title: String(data.get('title')), category: String(data.get('category')), propertyType: String(data.get('propertyType')), location: String(data.get('location')), area: String(data.get('area')), budgetFrom: Number(data.get('budgetFrom')), budgetTo: Number(data.get('budgetTo')), description: String(data.get('description')), deadline: String(data.get('deadline')) })
      setTenderStatus('success')
      form.reset()
    } catch { setTenderStatus('error') }
  }

  return <div className="site-shell">
    <header className={`site-header ${activeView === 'home' ? 'header-on-hero' : 'header-on-page'}`}>
      <a className="brand" href="#top" aria-label="РемонтДом — на главную"><span className="brand-mark">р</span><span>ремонт<span className="brand-muted">дом</span></span></a>
      <nav className="desktop-nav" aria-label="Основная навигация"><a className={activeView === 'services' ? 'active' : ''} href="#services">Услуги</a><a className={activeView === 'projects' ? 'active' : ''} href="#projects">Проекты</a><a className={activeView === 'process' ? 'active' : ''} href="#process">Процесс</a><a className={activeView === 'tenders' ? 'active' : ''} href="#tenders">Тендеры</a></nav>
      <div className="header-actions"><a className="header-phone" href="tel:+74951234567">+7 495 123-45-67</a><a className="header-cta" href="#estimate">Обсудить проект <Arrow /></a></div>
    </header>

    <main id="top" className={`view-${activeView}`}>
      <section className="hero-premium" data-screen="home">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="hero-content page-width">
          <SectionLabel index="01" light>Ремонт и архитектура</SectionLabel>
          <h1>Создаём<br /><em>пространства</em><br />для жизни.</h1>
          <p className="hero-lead">Ремонт квартир, домов и коммерческих объектов с одной командой, прозрачным бюджетом и вниманием к каждой детали.</p>
          <div className="hero-actions"><a className="button button-light" href="#estimate">Обсудить проект <Arrow /></a><a className="hero-scroll" href="#projects"><span className="scroll-line" /> Смотреть проекты</a></div>
          <div className="hero-facts"><span><b>8</b><small>лет в ремонте</small></span><span><b>240+</b><small>сданных проектов</small></span><span><b>4,9</b><small>средняя оценка</small></span></div>
        </div>
        <div className="hero-caption"><span>01</span><span>КВАРТИРЫ · ДОМА<br />КОММЕРЧЕСКИЕ ПРОСТРАНСТВА</span></div>
      </section>

      <section className="intro-section page-width" id="intro" data-screen="home"><div className="intro-mark">РД</div><div className="intro-copy"><SectionLabel index="01">О проекте</SectionLabel><h2>Ремонт — это не про стены.<br /><em>Это про то, что между ними.</em></h2><p>Мы соединяем архитектуру, инженерные решения и детали, которые делают дом вашим. Один подрядчик, прозрачная смета и команда, которая остаётся рядом до последнего светильника.</p><a className="text-link" href="#process">Узнать, как мы работаем <Arrow /></a></div></section>

      <section className="numbers-section" data-screen="home"><div className="page-width numbers-grid"><div><span>01</span><strong>633</strong><small>помещения<br />превратили в дома</small></div><div><span>02</span><strong>12</strong><small>недель — средний<br />срок проекта</small></div><div><span>03</span><strong>100%</strong><small>сметы под контролем<br />до сдачи объекта</small></div><div className="numbers-note">Делаем сложное<br /><em>понятным.</em></div></div></section>

      <section className="services-premium page-width" id="services" data-screen="services"><div className="section-headline"><div><SectionLabel index="02">Направления</SectionLabel><h2>Собираем ремонт<br /><em>целиком.</em></h2></div><p>От первой планировки до тёплого света в прихожей — одна команда и один ответственный за результат.</p></div><div className="filter-row premium-filters" role="tablist" aria-label="Категории услуг">{serviceCategories.map(category => <button key={category} className={serviceFilter === category ? 'filter active' : 'filter'} onClick={() => setServiceFilter(category)}>{category}</button>)}</div><div className="service-directory">{filteredServices.map((service, index) => <article className={`service-line ${index === 0 ? 'service-line-featured' : ''}`} key={service.id}><span className="service-line-number">0{index + 1}</span><span className="service-line-icon">{service.icon}</span><div className="service-line-copy"><h3>{service.title}</h3><p>{service.description}</p></div><div className="service-line-meta"><span>от {formatPrice(service.priceFrom)}</span><small>{service.duration}</small></div><a className="service-line-arrow" href="#estimate" aria-label={`Выбрать услугу ${service.title}`}><Arrow /></a></article>)}</div></section>

      <section className="projects-premium page-width" id="projects" data-screen="projects"><div className="section-headline"><div><SectionLabel index="03">Реализованные проекты</SectionLabel><h2>Архитектура,<br /><em>в которой живут.</em></h2></div><p>Собираем выразительные пространства из света, фактуры и точной инженерии — для частной жизни и большого города.</p></div><div className="project-showcase"><div className="project-main"><div className="project-main-image" style={{ backgroundImage: heroProject ? `linear-gradient(180deg, transparent 28%, rgba(10, 18, 35, .88)), url(${heroProjectImage})` : undefined }} /><div className="project-main-content"><span>{heroProject?.category} · {heroProject?.area}</span><h3>{heroProject?.title}</h3><p>{heroProject?.location} &nbsp; / &nbsp; {heroProject?.duration}</p></div><div className="project-counter"><b>0{activeProject + 1}</b> / 0{Math.max(projects.length, 3)}</div></div><div className="project-side-list">{projects.map((project, index) => <button className={`project-side-item ${index === activeProject ? 'active' : ''}`} key={project.id} onClick={() => setActiveProject(index)}><span>0{index + 1}</span><span>{project.title}</span><Arrow /></button>)}</div></div></section>

      <section className="process-premium" id="process" data-screen="process"><div className="page-width"><div className="section-headline section-headline-light"><div><SectionLabel index="04" light>Наш подход</SectionLabel><h2>Спокойный процесс.<br /><em>Красивый результат.</em></h2></div><p>Вы всегда понимаете, где мы находимся, сколько это стоит и что произойдёт дальше.</p></div><div className="process-timeline"><article><span>01</span><div><h3>Слушаем</h3><p>Разбираемся в вашем ритме жизни, пожеланиях и настоящих задачах пространства.</p></div></article><article><span>02</span><div><h3>Проектируем</h3><p>Собираем планировки, материалы и визуальный образ в одну понятную систему.</p></div></article><article><span>03</span><div><h3>Реализуем</h3><p>Координируем команду и держим сроки, бюджет и качество под контролем.</p></div></article></div></div></section>

      <section className="systems-section page-width" data-screen="process"><div className="section-headline"><div><SectionLabel index="05">Внутри проекта</SectionLabel><h2>Технологии,<br /><em>которые не видно.</em></h2></div><p>Хороший ремонт не кричит о себе. Он просто каждый день делает жизнь удобнее.</p></div><div className="systems-layout"><div className="systems-tabs" role="tablist" aria-label="Инженерные решения">{['Микроклимат', 'Свет и электрика', 'Хранение', 'Материалы'].map((item, index) => <button key={item} className={activeSystem === index ? 'system-tab active' : 'system-tab'} onClick={() => setActiveSystem(index)}><span>0{index + 1}</span>{item}<Arrow /></button>)}</div><div className="system-panel"><div className="system-panel-image" /><div><span className="panel-kicker">0{activeSystem + 1} / 04</span><h3>{['Микроклимат', 'Свет и электрика', 'Хранение', 'Материалы'][activeSystem]}</h3><p>{['Стабильная температура, тихая вентиляция и воздух, которым приятно дышать в течение всего дня.', 'Сценарии света для утра, работы, ужина и вечернего отдыха — всё управляется легко и естественно.', 'Встроенные решения, которые освобождают пространство и поддерживают порядок без лишнего визуального шума.', 'Фактура дерева, тактильный камень и покрытия, которые красиво стареют вместе с вашим домом.'][activeSystem]}</p></div></div></div></section>

      <section className="tenders-premium page-width" id="tenders" data-screen="tenders"><div className="section-headline"><div><SectionLabel index="06">Открытые тендеры</SectionLabel><h2>Найдите команду<br /><em>своего масштаба.</em></h2></div><p>Разместите задачу — подходящие подрядчики увидят детали, сроки и бюджет проекта.</p></div><div className="filter-row premium-filters"><button className={tenderFilter === 'Все' ? 'filter active' : 'filter'} onClick={() => setTenderFilter('Все')}>Все объекты</button><button className={tenderFilter === 'Квартира' ? 'filter active' : 'filter'} onClick={() => setTenderFilter('Квартира')}>Квартиры</button><button className={tenderFilter === 'Дом' ? 'filter active' : 'filter'} onClick={() => setTenderFilter('Дом')}>Дома</button></div><div className="tender-directory">{filteredTenders.map(tender => <article className="tender-line" key={tender.id}><div className="tender-line-type"><span>{tender.propertyType}</span><small>{tender.area}</small></div><div className="tender-line-title"><h3>{tender.title}</h3><p>{tender.location} · {tender.category}</p></div><div className="tender-line-budget"><small>Бюджет</small><strong>{formatPrice(tender.budgetFrom)} — {formatPrice(tender.budgetTo)}</strong></div><div className="tender-line-deadline"><small>Отклики до</small><strong>{formatDate(tender.deadline)}</strong><span>{tender.bidCount} откликов</span></div><a className="round-link" href="#tender-form" aria-label="Откликнуться на тендер"><Arrow /></a></article>)}</div><a className="button button-outline" href="#tender-form">Разместить свой тендер <Arrow /></a></section>

      <section className="estimate-premium" id="estimate" data-screen="estimate"><div className="page-width estimate-layout"><div className="estimate-copy"><SectionLabel index="07" light>Начнём с разговора</SectionLabel><h2>Пусть у проекта<br /><em>появится адрес.</em></h2><p>Расскажите, что задумали. В течение рабочего дня перезвоним, зададим правильные вопросы и дадим первые ориентиры по срокам и бюджету.</p><div className="manager-card"><span className="manager-avatar">А</span><span><b>Анна, руководитель проектов</b><small>Отвечает лично · пн–пт, 9:00–19:00</small></span></div></div><form className="lead-form lead-form-premium" onSubmit={handleLead}><label>Ваше имя<input name="name" placeholder="Как к вам обращаться?" required /></label><label>Телефон<input name="phone" placeholder="+7 900 000-00-00" required /></label><label>Email <span>(необязательно)</span><input name="email" type="email" placeholder="you@example.ru" /></label><label>Что будем делать<select name="serviceType" defaultValue="Ремонт под ключ"><option>Ремонт под ключ</option><option>Дизайн-проект</option><option>Ремонт дома</option><option>Пока не знаю</option></select></label><label className="form-wide">Расскажите о проекте <span>(необязательно)</span><textarea name="message" rows={3} placeholder="Площадь, адрес, пожелания…" /></label><button className="button button-light form-wide" disabled={leadStatus === 'sending'}>{leadStatus === 'sending' ? 'Отправляем…' : 'Обсудить проект'} <Arrow /></button>{leadStatus === 'success' && <p className="form-message form-wide success">Спасибо! Мы свяжемся с вами в течение рабочего дня.</p>}{leadStatus === 'error' && <p className="form-message form-wide error">Не получилось отправить. Попробуйте ещё раз.</p>}</form></div></section>

      <section className="tender-form-premium page-width" id="tender-form" data-screen="tender-form"><div className="section-headline"><div><SectionLabel index="08">Для заказчиков</SectionLabel><h2>Опишите задачу —<br /><em>мы найдём решения.</em></h2></div><p>Ваш тендер увидят команды, которые подходят по специализации, географии и масштабу.</p></div><form className="tender-form" onSubmit={handleTender}><label>Название проекта<input name="title" placeholder="Например, ремонт квартиры 72 м²" required /></label><label>Категория<select name="category" defaultValue="Комплексный ремонт"><option>Комплексный ремонт</option><option>Дизайн</option><option>Отделка</option><option>Загородные дома</option></select></label><label>Тип объекта<select name="propertyType" defaultValue="Квартира"><option>Квартира</option><option>Дом</option></select></label><label>Город / район<input name="location" placeholder="Москва, район…" required /></label><label>Площадь<input name="area" placeholder="72 м²" required /></label><label>Бюджет от<input name="budgetFrom" type="number" min="0" placeholder="950000" required /></label><label>Бюджет до<input name="budgetTo" type="number" min="0" placeholder="1350000" required /></label><label>Принимаем отклики до<input name="deadline" type="date" required /></label><label className="wide-field">О задаче<textarea name="description" rows={4} placeholder="Что нужно сделать, какие материалы уже выбраны…" required /></label><button className="button button-dark" disabled={tenderStatus === 'sending'}>{tenderStatus === 'sending' ? 'Публикуем…' : 'Опубликовать тендер'} <Arrow /></button>{tenderStatus === 'success' && <p className="form-message success">Тендер опубликован. Подрядчики уже могут отправлять отклики.</p>}{tenderStatus === 'error' && <p className="form-message error">Проверьте поля и попробуйте ещё раз.</p>}</form></section>
    </main>

    <footer className={`footer-premium ${activeView !== 'home' ? 'footer-hidden' : ''}`}><div className="page-width footer-top"><div><a className="brand footer-brand" href="#top"><span className="brand-mark">р</span><span>ремонт<span className="brand-muted">дом</span></span></a><p>Создаём пространства,<br />в которые хочется возвращаться.</p></div><div><SectionLabel index="09" light>Контакты</SectionLabel><a className="footer-phone" href="tel:+74951234567">+7 495 123-45-67</a><a href="mailto:hello@remontdom.ru">hello@remontdom.ru</a></div><div><SectionLabel index="" light>Навигация</SectionLabel><a href="#services">Услуги</a><a href="#projects">Проекты</a><a href="#tenders">Тендеры</a></div></div><div className="page-width footer-bottom"><span>© 2026 ремонтдом</span><span>Ремонтируем с уважением к вашей жизни.</span><a href="#top">Наверх ↑</a></div></footer>
  </div>
}

export default App
