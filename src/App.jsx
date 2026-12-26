import { useEffect, useState } from 'react'
import { UI, CATS, IMG, LANG, loadPrices, fmt } from './data.js'
import Admin from './Admin.jsx'

// Шапка: ссылки, язык и тема
function Header({ t, lang, setLang, dark, setDark }) {
  return (
    <header className="header">
      <a href="#" className="logo">☕ Cafe House</a>
      <nav>
        <a href="#menu">{t.menu}</a>
        <a href="#contacts">{t.contacts}</a>
        <a href="#book">{t.book}</a>
        <a href="#admin">{t.admin}</a>
      </nav>
      <div className="controls">
        <select value={lang} onChange={(e) => setLang(e.target.value)}>
          <option value="uz">O‘zbekcha</option>
          <option value="en">English</option>
          <option value="ru">Русский</option>
        </select>
        <button onClick={() => setDark(!dark)} title={dark ? t.light : t.dark}>
          {dark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}

// Главная страница
function Home({ t }) {
  return (
    <>
      <section className="hero" style={{ backgroundImage: `url(${IMG.hero})` }}>
        <div className="hero-content">
          <h1 className="fade-up">{t.heroTitle}</h1>
          <p className="fade-up delay">{t.heroSub}</p>
          <a className="btn fade-up delay" href="#menu">{t.seeMenu}</a>
        </div>
      </section>

      <section className="grid block">
        {t.features.map(([icon, title, text]) => (
          <div className="card reveal" key={title}>
            <span className="icon">{icon}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <Booking t={t} />
    </>
  )
}

// Форма бронирования: брони сохраняются в localStorage
function Booking({ t }) {
  const empty = { name: '', phone: '', date: '', time: '', guests: '2' }
  const [form, setForm] = useState(empty)
  const [done, setDone] = useState(false)

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const list = JSON.parse(localStorage.getItem('bookings') || '[]')
    localStorage.setItem('bookings', JSON.stringify([...list, { ...form, at: new Date().toLocaleString() }]))
    setForm(empty)
    setDone(true)
  }

  return (
    <section className="block reveal" id="book">
      <h2>{t.book}</h2>
      <form className="booking-form" onSubmit={submit}>
        <input required placeholder={t.name} value={form.name} onChange={change('name')} />
        <input required placeholder={t.phone} value={form.phone} onChange={change('phone')} />
        <input required type="date" value={form.date} onChange={change('date')} />
        <input required type="time" value={form.time} onChange={change('time')} />
        <input required type="number" min="1" max="20" placeholder={t.guests} value={form.guests} onChange={change('guests')} />
        <button className="btn" type="submit">{t.send}</button>
      </form>
      {done && <p className="success">{t.ok}</p>}
    </section>
  )
}

// Отдельная страница меню с фильтром по категориям
function Menu({ t, lang }) {
  const [cat, setCat] = useState('all')
  const items = loadPrices().filter((it) => cat === 'all' || it.c === cat)

  return (
    <section className="block">
      <h2>{t.menu}</h2>
      <div className="tabs">
        {['all', ...CATS].map((c) => (
          <button key={c} className={cat === c ? 'tab active' : 'tab'} onClick={() => setCat(c)}>
            {t.cats[c]}
          </button>
        ))}
      </div>
      <div className="grid">
        {items.map((it, i) => (
          <article className="dish" key={i}>
            <img src={IMG[it.img]} alt={it.n[LANG[lang]]} loading="lazy" />
            <div className="dish-body">
              <h3>{it.n[LANG[lang]]}</h3>
              <p className="price">{fmt(it.p, t.cur)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

// Контакты (внизу на всех страницах)
function Footer({ t }) {
  return (
    <footer className="footer" id="contacts">
      <h2>{t.contacts}</h2>
      <p>📞 +998 99 123 45 67</p>
      <p>📍 {t.address}</p>
      <p>🕒 {t.hours}</p>
      <p>Instagram: @cafehouse_bukhara · Telegram: @cafehouse_bukhara</p>
      <small>© 2026 Cafe House</small>
    </footer>
  )
}

export default function App() {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'ru')
  const [dark, setDark] = useState(localStorage.getItem('dark') === '1')
  const [hash, setHash] = useState(window.location.hash)
  const t = UI[lang]

  // Тема и язык сохраняются после перезагрузки
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('dark', dark ? '1' : '0')
  }, [dark])

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  // Следим за адресом (#menu, #admin)
  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Появление блоков при прокрутке
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('show')),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [hash])

  const page = hash === '#menu' ? 'menu' : hash === '#admin' ? 'admin' : 'home'

  return (
    <>
      <Header t={t} lang={lang} setLang={setLang} dark={dark} setDark={setDark} />
      {page === 'home' && <Home t={t} />}
      {page === 'menu' && <Menu t={t} lang={lang} />}
      {page === 'admin' && <Admin lang={lang} />}
      <Footer t={t} />
    </>
  )
}
