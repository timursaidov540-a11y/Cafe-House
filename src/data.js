// ====== Тексты сайта на трёх языках ======
export const UI = {
  uz: {
    cur: 'so‘m', menu: 'Menyu', contacts: 'Kontaktlar', book: 'Stol bron qilish', admin: 'Admin',
    heroTitle: 'Cafe House', heroSub: 'Buxoroning yuragida iliq va qulay makon', seeMenu: 'Menyuni ko‘rish',
    features: [
      ['🍵', 'An’anaviy taomlar', 'Buxoro oshxonasining haqiqiy ta’mi'],
      ['🌿', 'Tabiiy mahsulotlar', 'Har kuni yangidan tayyorlanadi'],
      ['🎶', 'Yumshoq muhit', 'Do‘stlar va oila uchun qulay joy'],
    ],
    name: 'Ismingiz', phone: 'Telefon', date: 'Sana', time: 'Vaqt', guests: 'Mehmonlar soni', send: 'Bron qilish',
    ok: 'Stolingiz muvaffaqiyatli bron qilindi!', hours: 'Du–Ju 7:00–22:00, Yakshanba — dam olish kuni',
    address: 'Buxoro sh., Navoiy ko‘chasi, 12', dark: 'Tungi rejim', light: 'Kunduzgi rejim',
    pass: 'Parol', enter: 'Kirish', wrong: 'Parol noto‘g‘ri', save: 'Saqlash', price: 'Narxlar',
    bookings: 'Bronlar', none: 'Hozircha bronlar yo‘q',
    cats: { all: 'Hammasi', starter: 'Gazaklar', soup: 'Sho‘rvalar', main: 'Asosiy taomlar', dessert: 'Shirinliklar', drink: 'Ichimliklar' },
  },
  en: {
    cur: 'sum', menu: 'Menu', contacts: 'Contacts', book: 'Book a table', admin: 'Admin',
    heroTitle: 'Cafe House', heroSub: 'A cozy place in the heart of Bukhara', seeMenu: 'View menu',
    features: [
      ['🍵', 'Traditional dishes', 'The real taste of Bukhara cuisine'],
      ['🌿', 'Fresh ingredients', 'Prepared fresh every day'],
      ['🎶', 'Cozy atmosphere', 'A great place for friends and family'],
    ],
    name: 'Your name', phone: 'Phone', date: 'Date', time: 'Time', guests: 'Guests', send: 'Book now',
    ok: 'Your table has been successfully booked!', hours: 'Mon–Fri 7:00–22:00, Sunday — day off',
    address: 'Navoi street 12, Bukhara', dark: 'Dark theme', light: 'Light theme',
    pass: 'Password', enter: 'Log in', wrong: 'Wrong password', save: 'Save', price: 'Prices',
    bookings: 'Bookings', none: 'No bookings yet',
    cats: { all: 'All', starter: 'Starters', soup: 'Soups', main: 'Main dishes', dessert: 'Desserts', drink: 'Drinks' },
  },
  ru: {
    cur: 'сум', menu: 'Меню', contacts: 'Контакты', book: 'Забронировать столик', admin: 'Админ',
    heroTitle: 'Cafe House', heroSub: 'Уютное место в сердце Бухары', seeMenu: 'Смотреть меню',
    features: [
      ['🍵', 'Традиционные блюда', 'Настоящий вкус бухарской кухни'],
      ['🌿', 'Свежие продукты', 'Готовим каждый день заново'],
      ['🎶', 'Уютная атмосфера', 'Отличное место для друзей и семьи'],
    ],
    name: 'Ваше имя', phone: 'Телефон', date: 'Дата', time: 'Время', guests: 'Гостей', send: 'Забронировать',
    ok: 'Ваш столик успешно забронирован!', hours: 'Пн–Пт 7:00–22:00, Вс — выходной',
    address: 'г. Бухара, ул. Навои, 12', dark: 'Тёмная тема', light: 'Светлая тема',
    pass: 'Пароль', enter: 'Войти', wrong: 'Неверный пароль', save: 'Сохранить', price: 'Цены',
    bookings: 'Брони', none: 'Броней пока нет',
    cats: { all: 'Все', starter: 'Закуски', soup: 'Супы', main: 'Основные блюда', dessert: 'Десерты', drink: 'Напитки' },
  },
}

// Индекс названия в массиве n: 0 — uz, 1 — en, 2 — ru
export const LANG = { uz: 0, en: 1, ru: 2 }
export const CATS = ['starter', 'soup', 'main', 'dessert', 'drink']

// Фото с Unsplash (если какое-то не открывается, замените ссылку здесь)
export const IMG = {
  hero: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1600',
  salad: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
  food: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
  meat: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600',
  dessert: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600',
  coffee: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
  drink: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
}

// ====== Меню: c — категория, p — цена в сумах, n — названия [uz, en, ru] ======
export const MENU = [
  { c: 'starter', p: 23500, img: 'salad', n: ['Achchiq chuchuk', 'Achichuk salad', 'Салат ачичук'] },
  { c: 'starter', p: 28000, img: 'salad', n: ['Mavsumiy salat', 'Seasonal salad', 'Салат из сезонных овощей'] },
  { c: 'starter', p: 16500, img: 'food', n: ['Go‘shtli somsa', 'Meat somsa', 'Сомса с мясом'] },
  { c: 'starter', p: 33000, img: 'food', n: ['Kutab (ko‘kat, pishloq)', 'Kutab with greens & cheese', 'Кутабы с зеленью и сыром'] },
  { c: 'starter', p: 33000, img: 'food', n: ['Go‘shtli chebureki', 'Meat chebureki', 'Чебуреки с мясом'] },
  { c: 'soup', p: 33000, img: 'salad', n: ['Okroshka', 'Vegetable okroshka', 'Овощная окрошка'] },
  { c: 'soup', p: 44000, img: 'food', n: ['Kufta sho‘rva', 'Meatball soup', 'Суп с фрикадельками'] },
  { c: 'soup', p: 35000, img: 'food', n: ['Mastava', 'Mastava', 'Мастава'] },
  { c: 'soup', p: 45000, img: 'meat', n: ['Shurpa', 'Shurpa', 'Шурпа'] },
  { c: 'main', p: 45000, img: 'meat', n: ['Osh (palov)', 'Plov', 'Плов'] },
  { c: 'main', p: 42000, img: 'meat', n: ['Lag‘mon', 'Lagman', 'Лагман'] },
  { c: 'main', p: 38000, img: 'food', n: ['Manti (6 dona)', 'Manti (6 pcs)', 'Манты (6 шт.)'] },
  { c: 'main', p: 27500, img: 'meat', n: ['Qo‘y shashlik (1 shish)', 'Lamb shashlik (1 skewer)', 'Шашлык из баранины (1 шампур)'] },
  { c: 'main', p: 32000, img: 'meat', n: ['Tovuq kabob', 'Chicken kebab', 'Куриный кебаб'] },
  { c: 'main', p: 48000, img: 'meat', n: ['Dimlama', 'Dimlama', 'Димлама'] },
  { c: 'main', p: 40000, img: 'food', n: ['Chuchvara', 'Chuchvara', 'Чучвара'] },
  { c: 'main', p: 45000, img: 'meat', n: ['Mol go‘shtli burger', 'Beef burger', 'Бургер с говядиной'] },
  { c: 'main', p: 36000, img: 'food', n: ['Tovuqli sendvich', 'Chicken sandwich', 'Сэндвич с курицей'] },
  { c: 'dessert', p: 22000, img: 'dessert', n: ['Paxlava', 'Baklava', 'Пахлава'] },
  { c: 'dessert', p: 38000, img: 'dessert', n: ['Cheesecake', 'Cheesecake', 'Чизкейк'] },
  { c: 'dessert', p: 25000, img: 'dessert', n: ['Chak-chak', 'Chak-chak', 'Чак-чак'] },
  { c: 'dessert', p: 20000, img: 'dessert', n: ['Muzqaymoq', 'Ice cream', 'Мороженое'] },
  { c: 'drink', p: 15000, img: 'coffee', n: ['Espresso', 'Espresso', 'Эспрессо'] },
  { c: 'drink', p: 25000, img: 'coffee', n: ['Kapuchino', 'Cappuccino', 'Капучино'] },
  { c: 'drink', p: 28000, img: 'coffee', n: ['Latte', 'Latte', 'Латте'] },
  { c: 'drink', p: 15000, img: 'drink', n: ['Ko‘k choy (choynak)', 'Green tea (pot)', 'Зелёный чай (чайник)'] },
  { c: 'drink', p: 35000, img: 'drink', n: ['Zafaronli choy', 'Saffron tea', 'Чай с шафраном'] },
  { c: 'drink', p: 22000, img: 'drink', n: ['Tabiiy sharbat', 'Fresh juice', 'Свежевыжатый сок'] },
  { c: 'drink', p: 15000, img: 'drink', n: ['Sprite 0.5', 'Sprite 0.5 L', 'Sprite 0.5 л'] },
]

// Цены, которые меняют в админке, хранятся в localStorage браузера
export function loadPrices() {
  const saved = JSON.parse(localStorage.getItem('prices') || 'null')
  return MENU.map((item, i) => ({ ...item, p: saved ? saved[i] : item.p }))
}

export function savePrices(items) {
  localStorage.setItem('prices', JSON.stringify(items.map((it) => it.p)))
}

// 23500 -> "23 500 сум"
export const fmt = (n, cur) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ' + cur
