# LuxeWear — Loyiha Umumiy Ko'rinishi

Uch qismdan iborat: **frontend** (mijoz sayti + admin panel), **backend** (FastAPI API),
va **bot** (Telegram bot + Mini App integratsiyasi). Har biri mustaqil papka/paket
sifatida yetkazib berilgan, lekin birgalikda bitta tizim sifatida ishlaydi.

```
┌─────────────────┐        ┌──────────────────┐        ┌─────────────────┐
│    FRONTEND      │◀──────▶│      BACKEND       │◀──────▶│       BOT         │
│  React + Vite     │  REST  │  FastAPI + Postgres │  HTTP  │  aiogram + FastAPI │
│  (veb-sayt +       │  API   │  (mahsulot, savat,   │        │  (bildirishnoma,    │
│   Telegram Mini App)│        │   buyurtma, auth)     │        │   /start, hisob ulash)│
└─────────────────┘        └──────────────────┘        └─────────────────┘
        ▲                                                          │
        └──────────── Telegram ichida WebApp sifatida ochiladi ────┘
```

**Ishga tushirish tartibi:** backend → bot → frontend (har birining o'z README.md
faylida batafsil ko'rsatma bor).

## Bu versiyada nima qilindi

Yuklab olingan loyiha allaqachon ancha rivojlangan edi (FastAPI backend, POS/inventar
boshqaruv paneli, mijoz sayti scaffoldi) — lekin ishlaydigan holatga keltirish va so'ralgan
funksiyalarni (ochilish animatsiyasi, mavzu tizimi, Telegram bot) qo'shish talab qilinardi.

**Backend — asosiy tuzatishlar:**
- 19 ta API route faylidan 16 tasi mavjud bo'lmagan modullardan import qilardi
  (`app.db.database`, alohida model fayllari va h.k.) — bular jim xato bilan
  "yashiringan" edi (server ishga tushardi, lekin bu endpointlar ishlamasdi).
  Hammasi tuzatildi.
- Xuddi shu 16 ta router hech biri o'z URL prefiksini belgilamagan edi — hammasi
  bitta `/api/v1/` manzilida to'qnashardi. Har biriga alohida prefiks berildi.
- `passlib`/`bcrypt` versiyalari mos kelmasligi sababli server birinchi parolni
  hash qilishda ishdan chiqardi — versiya qat'iylashtirildi.
- Yangi: onlayn `Order`/`OrderItem` modeli (avval faqat do'kondagi kassir uchun
  POS `Sale` bor edi, mijoz checkout'i uchun alohida model yo'q edi).
- **34 ta so'rovdan iborat end-to-end test** bilan tekshirildi (haqiqiy FastAPI
  ilova + vaqtinchalik SQLite baza orqali: ro'yxatdan o'tish → mahsulot yaratish →
  savat → sevimlilar → checkout → sharh → tavsiyalar → bildirishnomalar → admin
  panellar). Batafsil: `backend/README.md`.

**Frontend — asosiy o'zgarishlar:**
- Ochilish ekrani (Intro) to'liq qayta qurildi: haqiqiy SVG logotip
  "chizilish" animatsiyasi, keyin yorqinlik effekti, brend nomi/shior,
  yuklash indikatori — ~2.8 soniyada.
- Ikkita bir-biriga zid CSS o'zgaruvchilar tizimi bitta izchil tizimga
  birlashtirildi; dark rejim endi faqat binafsha+moviy-yashil (cyan) neon
  ranglaridan foydalanadi (uchinchi pushti rang olib tashlandi).
- Bosh sahifa animatsiyalari (navbar, hero, kategoriyalar, mahsulotlar)
  Intro tugagach ko'rinadigan qilib bog'landi (avval fon ostida "yashirincha"
  o'ynalib bo'lardi).
- Savat/Sevimlilar mahalliy (localStorage)dan serverga ulandi — bu aynan
  veb-sayt va Telegram Mini App o'rtasidagi sinxronizatsiya mexanizmi.
- Barcha sahifalar (Mahsulotlar, Kategoriyalar, Qidiruv, Buyurtmalar, Profil)
  soxta (mock) ma'lumotlardan haqiqiy API'ga ulandi.
- Checkout sahifasi yangidan yaratildi (avval umuman yo'q edi).
- `npm run build` orqali muntazam tekshirilib borildi.

**Bot — butunlay yangi loyiha** (avval mavjud emas edi): aiogram 3 + FastAPI,
`/start` buyrug'i, Mini App tugmalari, hisob ulash oqimi, va barcha bildirishnoma
turlari uchun shablonlar. Batafsil: `bot/README.md`.

## Halol cheklovlar

- **Admin panelning POS/moliya/inventarizatsiya bo'limlari** (Sales, Purchases,
  Returns, Debtors, Finance, Reports) — backend import xatolari tuzatildi va
  asosiy CRUD amallar ishlaydi, lekin chuqur buxgalteriya mantig'ini (masalan,
  foyda hisob-kitoblari) qayta tekshirish ushbu ishning markazida emas edi.
- **To'lov integratsiyasi**: checkout "onlayn karta" variantini taklif qiladi,
  lekin haqiqiy to'lov shlyuzi (Payme/Click/Stripe) ulanmagan — buyurtma
  `payment_status=pending` bilan yaratiladi, admin qo'lda tasdiqlaydi.
- **Telegram bot haqiqiy tokenda sinovdan o'tkazilmagan** — bu muhitda
  `api.telegram.org`ga tarmoq ulanishi yo'q, shuning uchun bot mantig'i
  simulyatsiya qilingan Telegram mijozi bilan tekshirildi. O'z bot
  tokeningiz bilan `/start`ni albatta sinab ko'ring.
- **Rang/o'lcham bo'yicha server-side filtrlash** mahsulotlar ro'yxatida hali
  yo'q (kategoriya, narx, qidiruv, aksiya filtri — hammasi ishlaydi).
- Admin panelning o'zi (dizayn/animatsiya) o'zgartirilmadi — spetsifikatsiya
  buni faqat mijoz tomoni uchun so'ragan edi va admin allaqachon ishlar holatda.

## Fayllar

- `luxewear-frontend.zip` — mijoz sayti (`frontend/`) + admin panel (`admin/`)
- `luxewear-backend.zip` — FastAPI backend
- `luxewear-bot.zip` — Telegram bot xizmati
