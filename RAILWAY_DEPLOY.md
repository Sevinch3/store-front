# LuxeWear'ni Railway'ga Deploy Qilish

Uchta alohida Railway **xizmati** (service) + bitta **Postgres** plagini kerak bo'ladi,
barchasi bitta Railway **loyihasi** (project) ichida. Har birini GitHub repo yoki
to'g'ridan-to'g'ri papkadan (`railway up`) deploy qilishingiz mumkin.

```
Railway loyihasi: luxewear
 ├── Postgres (plagin)
 ├── backend    (bu papka — luxewear-backend)
 ├── bot        (luxewear-bot)
 └── frontend   (luxewear-app)
```

Har bir papkada allaqachon `railway.json` bor — Railway buni avtomatik topadi,
qo'lda build/start buyruqlarini kiritish shart emas.

## 1. Postgres qo'shish

Railway loyihasida **+ New → Database → PostgreSQL** ni bosing. Railway avtomatik
`DATABASE_URL` (va boshqa `PG*` o'zgaruvchilar)ni shu plagin ichida yaratadi.

## 2. Backend xizmati

Repo/papkani ulang (root sifatida `luxewear-backend` papkasini ko'rsating).
**Variables** bo'limida quyidagilarni qo'shing:

| O'zgaruvchi | Qiymat |
|---|---|
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` (Railway'ning o'zi taklif qiladi) |
| `SECRET_KEY` | tasodifiy uzun satr (masalan `openssl rand -hex 32` natijasi) |
| `DEBUG` | `False` |
| `ALLOWED_ORIGINS` | frontend xizmati domeni, masalan `https://luxewear-app-production.up.railway.app` |
| `FIRST_ADMIN_EMAIL` / `FIRST_ADMIN_PASSWORD` | o'zingiznikiga almashtiring |
| `TELEGRAM_BOT_TOKEN` | @BotFather tokeni |
| `TELEGRAM_BOT_USERNAME` | bot username (@ belgisiz) |
| `TELEGRAM_WEBAPP_URL` | frontend xizmati domeni (yuqoridagi bilan bir xil) |
| `BOT_INTERNAL_URL` | bot xizmati domeni, masalan `https://luxewear-bot-production.up.railway.app` |
| `INTERNAL_SHARED_SECRET` | tasodifiy satr — **bot xizmatida ham AYNAN shu qiymat** |

`PORT`ni o'zingiz qo'shmang — Railway buni avtomatik beradi, `railway.json` esa
`--port $PORT` orqali to'g'ridan-to'g'ri ishlatadi. `DATABASE_URL` Railway'dan
`postgresql://...` shaklida kelsa ham, backend uni o'zi avtomatik
`postgresql+psycopg://...` ga o'giradi (`app/core/config.py`), shuning uchun
qo'lda o'zgartirish shart emas.

Deploy bo'lgach, bir martalik buyruq bilan bazani boshlang'ich ma'lumotlar
bilan to'ldiring (Railway'ning **Shell** yoki **Run Command** funksiyasi orqali,
shu xizmat konteynerida):
```bash
python -m app.seed
```

## 3. Bot xizmati

Repo/papkani ulang (root: `luxewear-bot`). Quyidagi o'zgaruvchilarni qo'shing:

| O'zgaruvchi | Qiymat |
|---|---|
| `BOT_TOKEN` | backenddagi `TELEGRAM_BOT_TOKEN` bilan **bir xil** |
| `WEBAPP_URL` | frontend domeni |
| `BACKEND_URL` | backend domeni + `/api/v1`, masalan `https://luxewear-backend-production.up.railway.app/api/v1` |
| `INTERNAL_SHARED_SECRET` | backenddagi bilan **bir xil** |
| `USE_WEBHOOK` | `True` (production'da doim shunday — polling emas) |
| `WEBHOOK_URL` | shu bot xizmatining o'z domeni + `/telegram/webhook` |
| `WEBHOOK_SECRET` | tasodifiy satr |

`PORT` kerak emas (Railway avtomatik beradi). Deploy bo'lgach, ilova o'zi
`bot.set_webhook(...)` chaqiradi (`app/server.py` `on_startup`) — qo'shimcha
qadam shart emas.

## 4. Frontend xizmati

Repo/papkani ulang (root: `luxewear-app`). Faqat bitta o'zgaruvchi kerak:

| O'zgaruvchi | Qiymat |
|---|---|
| `VITE_API_URL` | backend domeni + `/api/v1` |

**Muhim:** `VITE_*` o'zgaruvchilar build vaqtida ichiga "quyiladi" (Vite
konventsiyasi) — shuning uchun uni deploy qilishdan OLDIN sozlang, aks holda
qayta build (redeploy) qilish kerak bo'ladi.

## 5. Tekshirish tartibi (birinchi deploy)

1. Postgres qo'shing.
2. Backend'ni deploy qiling, domenini oling.
3. Frontend'ni backend domeni bilan deploy qiling, domenini oling.
4. Bot'ni backend+frontend domenlari bilan deploy qiling, domenini oling.
5. Backend'ning `ALLOWED_ORIGINS` va `TELEGRAM_WEBAPP_URL` / `BOT_INTERNAL_URL`
   larni endi ma'lum bo'lgan frontend/bot domenlariga yangilang, qayta deploy
   qiling (Railway o'zgaruvchi o'zgarganda avtomatik qayta ishga tushiradi).
6. `python -m app.seed` ni backend konteynerida ishga tushiring.
7. @BotFather'da `/setmenubutton` orqali frontend domenini Mini App URL
   sifatida belgilang (batafsil: `bot/README.md`).

Doiraviy bog'liqlik (backend frontend domenini bilishi kerak, frontend esa
backend domenini) — shuning uchun yuqoridagi tartib ana shu tarzda: avval
domenlarni oling, keyin bir-biriga bog'lang.
