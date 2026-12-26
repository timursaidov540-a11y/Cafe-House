import { useState } from 'react'
import { UI, LANG, loadPrices, savePrices } from './data.js'

const ADMIN_PASSWORD = 'admin123' // поменяйте на свой пароль

// Админ-панель: меняем цены и смотрим брони
export default function Admin({ lang }) {
  const t = UI[lang]
  const [logged, setLogged] = useState(false)
  const [pass, setPass] = useState('')
  const [wrong, setWrong] = useState(false)
  const [items, setItems] = useState(loadPrices())
  const [saved, setSaved] = useState(false)
  const bookings = JSON.parse(localStorage.getItem('bookings') || '[]')

  if (!logged) {
    return (
      <section className="block">
        <h2>{t.admin}</h2>
        <div className="booking-form">
          <input type="password" placeholder={t.pass} value={pass} onChange={(e) => setPass(e.target.value)} />
          <button className="btn" onClick={() => (pass === ADMIN_PASSWORD ? setLogged(true) : setWrong(true))}>
            {t.enter}
          </button>
        </div>
        {wrong && <p className="error">{t.wrong}</p>}
      </section>
    )
  }

  const changePrice = (i, value) => {
    setItems(items.map((it, idx) => (idx === i ? { ...it, p: Number(value) } : it)))
    setSaved(false)
  }

  const save = () => {
    savePrices(items)
    setSaved(true)
  }

  return (
    <section className="block">
      <h2>{t.admin}</h2>

      <h3>{t.price}</h3>
      <table>
        <tbody>
          {items.map((it, i) => (
            <tr key={i}>
              <td>{it.n[LANG[lang]]}</td>
              <td>
                <input type="number" value={it.p} onChange={(e) => changePrice(i, e.target.value)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn" onClick={save}>{t.save}</button>
      {saved && <p className="success">✔</p>}

      <h3>{t.bookings}</h3>
      {bookings.length === 0 ? (
        <p>{t.none}</p>
      ) : (
        <table>
          <tbody>
            {bookings.map((b, i) => (
              <tr key={i}>
                <td>{b.name}</td>
                <td>{b.phone}</td>
                <td>{b.date} {b.time}</td>
                <td>{b.guests}</td>
                <td>{b.at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
