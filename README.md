# Denta Premium — Стоматологическая клиника

Премиальный лендинг стоматологической клиники для Казахстана.

## Стек

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- React Hook Form + Zod
- Lucide React

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Сборка

```bash
npm run build
npm start
```

## Структура

```
app/
  layout.tsx        # Root layout + Google Fonts + JSON-LD schema
  page.tsx          # Main page composition
  globals.css       # Global styles + CSS variables
components/
  ui/
    Button.tsx      # Reusable button with Framer Motion
    Modal.tsx       # Booking modal with React Hook Form + Zod
  sections/
    Navbar.tsx      # Sticky nav + mobile burger overlay
    Hero.tsx        # Full-height hero with stats bar
    Features.tsx    # 3x2 feature cards
    Services.tsx    # Tabbed services section
    About.tsx       # About + animated counters
    Doctors.tsx     # Doctor cards grid
    Process.tsx     # 4-step timeline
    Prices.tsx      # Filterable price table
    Reviews.tsx     # Auto-play carousel
    CtaBanner.tsx   # Gold CTA banner
    Contacts.tsx    # Contact info + map
    Footer.tsx      # Footer with nav and socials
lib/
  constants.ts      # All clinic data (CLINIC, DOCTORS, SERVICES, PRICES, REVIEWS, FEATURES)
  utils.ts          # cn() utility
```

## Персонализация

Все демо-данные находятся в `lib/constants.ts`. Замените:
- `CLINIC` — данные клиники (название, адрес, телефон, ссылки)
- `DOCTORS` — данные врачей (фото, имена, специальности)
- `SERVICES` — услуги и процедуры
- `PRICES` — прайс-лист
- `REVIEWS` — отзывы пациентов
