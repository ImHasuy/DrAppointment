# DrAppointment – Frontend

Magyar nyelvű online időpontfoglaló felület egy orvosi rendelő számára.
Angular 22 + Tailwind CSS 4 + Angular CDK.

## Funkciók

- **Főoldal** – üdvözlő szöveg, heti rendelési idő kártya, „Időpontot foglalok” gomb.
- **Foglalás** (`/foglalas`)
  1. **Nap kiválasztása** naptárból. Csak hétfő–péntek választható; a hétvége, az elmúlt napok,
     a szünnapok (pl. ünnepek) és a betelt napok le vannak tiltva.
  2. **Időpont kiválasztása**: 20 perces időpontok 08:00–12:00 és 13:00–15:00 között.
     A foglalt és az elmúlt időpontok nem választhatók.
  3. **Megjegyzés** (nem kötelező, max. 1000 karakter).
  4. **Megerősítés** felugró ablakban. Az eredmény (sikeres / sikertelen) 5 másodpercig látszik,
     utána az oldal visszairányít a főoldalra.

## Indítás

Előfeltétel: Node.js és npm (az Angular 22 által támogatott verzió).

```bash
npm install
npm start          # fejlesztői szerver: http://localhost:4200
```

| Parancs         | Mit csinál                                   |
| --------------- | -------------------------------------------- |
| `npm start`     | fejlesztői szerver automatikus újratöltéssel |
| `npm run build` | éles build a `dist/frontend` mappába         |
| `npm test`      | unit tesztek (Vitest)                        |

## Backend és dummy adatok

A backend válaszformátuma még nincs véglegesítve, ezért az alkalmazás jelenleg **dummy adatokkal**
működik. A kapcsoló a `src/app/core/config/api.config.ts` fájlban van:

```ts
export const API_BASE_URL = 'http://localhost:3000/v1';
export const USE_MOCK_API = true; // false = valódi backend hívása
```

A frontend két adatforrást használ:

| #   | Mit ad vissza                    | Metódus                         | Végpont (feltételezett)         |
| --- | -------------------------------- | ------------------------------- | ------------------------------- |
| 1   | már foglalt időpontok            | `getAppointments(from, to)`     | `GET /appointments?from=&to=`   |
| 2   | szünnapok (nincs rendelés)       | `getSpecialDays()`              | `GET /special-days`             |
| –   | új foglalás létrehozása          | `createBooking(request)`        | `POST /appointments`            |

**Mock módban** (`core/api/mock/`):
- az időpontok kb. negyede foglalt, és a 2 nap múlva következő munkanap teljesen betelt;
- szünnap: karácsony, szilveszter, újév, március 15., valamint egy „Szakmai továbbképzés” nap 4 nappal később;
- a lefoglalt időpont az oldal újratöltéséig foglaltként jelenik meg.

**Ha elkészül a backend:**
1. Igazítsd a válaszok átalakítását a `core/api/booking-response.mapper.ts` fájlban a végleges
   formátumhoz. Máshol nem kell módosítani.
2. Ellenőrizd a végpontok útvonalát a `core/api/http-booking-api.ts` fájlban.
3. Állítsd `USE_MOCK_API = false`-ra.

> **Nyitott kérdések a backend felé:** a `CreateAppointmentDto` jelenleg `examinationId`-t és
> `patientId`-t is vár, ezeket a frontend még nem küldi (nincs bejelentkezés és vizsgálattípus-választás).
> Az `/appointments` végpontok admin jogosultságot kérnek, a `/special-days` végpont pedig még nem létezik.

## Mappaszerkezet

```
src/app/
├── core/                      # nincs benne képernyő, csak logika és adat
│   ├── config/                # backend URL, mock kapcsoló
│   ├── models/                # adatszerkezetek (interfészek)
│   ├── utils/                 # DateUtils, HungarianDateFormat, Countdown
│   ├── domain/                # üzleti szabályok (lásd lent)
│   └── api/                   # BookingApi (absztrakt), HttpBookingApi, mapper, provider
│       └── mock/              # MockBookingApi, MockDataFactory
├── features/
│   ├── welcome/welcome-page/  # főoldal
│   └── booking/
│       ├── booking.store.ts   # a foglalóoldal állapota
│       ├── booking-page/      # az oldal, ami összerakja a lépéseket
│       └── components/        # calendar, time-slot-picker, comment-field, confirm-dialog
├── layout/header/             # fejléc
├── app.config.ts              # szolgáltatások (router, HttpClient, BookingApi)
└── app.routes.ts              # útvonalak: '' és 'foglalas'
```

### Felépítési elvek

- **Rétegek:** a `features` használja a `core`-t, de a `core` soha nem hivatkozik a `features`-re.
  Így a megjelenés és a logika egymástól függetlenül módosítható.
- **Egy fájl = egy osztály = egy felelősség.**
- **Az üzleti szabályok a `core/domain`-ben vannak**, Angular nélkül is tesztelhető osztályokban:
  - `TimeOfDay` – óra:perc érték;
  - `WorkingPeriod` – egy rendelési blokk (pl. 08:00–12:00) és az időpontjai;
  - `WorkingSchedule` – munkanapok, blokkok, időpont hossza. **A rendelési idő itt módosítható**
    (`createDefault()`); a változás a naptárban és a főoldalon is megjelenik;
  - `TimeSlot` – egy konkrét időpont és az állapota (szabad / foglalt / elmúlt);
  - `Availability` – eldönti egy napról vagy időpontról, hogy foglalható-e.
- **Az API absztrakt osztály mögött van** (`BookingApi`): a komponensek nem tudják, hogy mock
  vagy valódi backend válaszol. A választás a `provideBookingApi()`-ban történik.
- **Az állapotkezelés signalokkal történik:** a `BookingStore` csak olvasható signalokat ad ki, és
  metódusokon keresztül módosítható (`selectDate`, `selectTime`, `setComment`, …).

## Felhasznált csomagok

| Csomag                    | Mire kell                                                        |
| ------------------------- | ---------------------------------------------------------------- |
| `@angular/router`         | oldalak közti navigáció (Angular része)                          |
| `@angular/cdk`            | a megerősítő popup (`Dialog`): fókuszkezelés, Esc, háttér        |
| `tailwindcss`             | stílusok utility osztályokkal                                    |

A dátumok magyar formázását a böngésző beépített `Intl` API-ja végzi, ehhez nincs szükség külön csomagra.

## Tesztek

```bash
npm test
```

- `core/domain/working-schedule.spec.ts` – időpontok generálása, munkanapok, `TimeOfDay`.
- `core/domain/availability.spec.ts` – foglalt, elmúlt, betelt, szünnap és hétvége felismerése.
- `app.spec.ts` – a gyökérkomponens létrejön, és megjelenik a fejléc.
