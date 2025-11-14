# BnbAir - Creative Stay Booking Platform

En fullstack webbapplikation för att boka kreativa boenden, inspirerad av Airbnb men specialiserad för konstnärer, musiker, författare och andra kreativa personer.

## 🌟 Funktioner

### Frontend
- ✅ **Modern React-applikation** med TypeScript
- ✅ **Responsiv design** med Tailwind CSS
- ✅ **Sökfunktionalitet** för boenden
- ✅ **Bokningssystem** med datum och gästhantering
- ✅ **Användarautentisering** (registrering och inloggning)
- ✅ **Mina bokningar** - översikt över gjorda bokningar
- ✅ **Snabb navigation** mellan sidor med React Router

### Backend
- ✅ **RESTful API** med Node.js/Express
- ✅ **Användarhantering** med bcrypt och JWT
- ✅ **CRUD-operationer** för bokningar och boenden
- ✅ **API-dokumentation**
- ✅ **CORS-stöd** för frontend-integration

### Design & UX
- ✅ **Responsiv design** för mobil, tablet och desktop
- ✅ **Moderna UI-komponenter** med rundade hörn och skuggor
- ✅ **Gradient bakgrunder** för visuell appeal
- ✅ **Tillgänglighet** med focus states
- ✅ **Snabba laddningstider**

## 📁 Projektstruktur

```
BNBAIR-main/
├── bnbair-booking/          # Frontend (React + TypeScript + Tailwind)
│   ├── src/
│   │   ├── pages/           # Sidkomponenter (TypeScript)
│   │   ├── services/        # API-integration med type-safe generics
│   │   ├── data/            # Typed mock data (.ts)
│   │   └── types.ts         # Centrala TypeScript interfaces
│   ├── public/              # Statiska filer
│   ├── TYPESCRIPT.md        # TypeScript dokumentation
│   └── package.json
│
├── backend/                 # Backend (Node.js + Express)
│   ├── routes/              # API routes
│   │   ├── auth.js         # Autentisering
│   │   ├── bookings.js     # Bokningar
│   │   └── listings.js     # Boenden
│   ├── middleware/          # Express middleware
│   ├── data/               # Databas (in-memory)
│   ├── server.js           # Server entry point
│   └── package.json
│
└── README.md               # Denna fil
```

## 🚀 Installation & Körning

### Förutsättningar
- Node.js (v16 eller senare)
- npm eller yarn

### Backend

1. Gå till backend-mappen:
```bash
cd backend
```

2. Installera dependencies:
```bash
npm install
```

3. Starta servern:
```bash
npm start
```

Backend körs nu på `http://localhost:3001`

### Frontend

1. Öppna en ny terminal och gå till frontend-mappen:
```bash
cd bnbair-booking
```

2. Installera dependencies:
```bash
npm install
```

3. Starta utvecklingsservern:
```bash
npm run dev
```

Frontend körs nu på `http://localhost:5173`

## 🔧 Teknologier

### Frontend
- **React 19** - UI framework
- **TypeScript** - Full type safety med interfaces och generics
- **Tailwind CSS 4** - Styling
- **React Router 7** - Navigation
- **Vite** - Build tool med TypeScript support

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Registrera ny användare
- `POST /api/auth/login` - Logga in
- `GET /api/auth/verify` - Verifiera token

### Listings (Boenden)
- `GET /api/listings` - Hämta alla boenden
- `GET /api/listings/:id` - Hämta specifikt boende
- `GET /api/listings?city=Berlin&guests=2` - Sök boenden

### Bookings (Bokningar)
- `GET /api/bookings` - Hämta bokningar (kräver auth)
- `GET /api/bookings/:id` - Hämta specifik bokning
- `POST /api/bookings` - Skapa bokning
- `DELETE /api/bookings/:id` - Ta bort bokning (kräver auth)

## 💾 Databas

För utveckling används en in-memory databas. Data sparas i `backend/data/database.js`.

För produktion rekommenderas:
- **MongoDB** med Mongoose
- **PostgreSQL** med Sequelize eller Prisma
- **MySQL** med Sequelize

## 🎨 Design

Designen är inspirerad av Airbnb men med en kreativ twist:
- **Färgschema**: Sandfärger (#f5e6d3, #e8d4ba) för en varm, kreativ känsla
- **Typografi**: System fonts för snabb laddning
- **Rundade hörn** och **mjuka skuggor** för modern look
- **Responsiv grid** för alla skärmstorlekar

## 🔐 Säkerhet

- Lösenord hashas med bcrypt
- JWT för säker autentisering
- CORS-konfiguration för säker frontend-integration
- Input-validering på både frontend och backend

## 📱 Responsiv Design

Applikationen är fullt responsiv och fungerar på:
- 📱 Mobil (320px och uppåt)
- 📱 Tablet (768px och uppåt)
- 💻 Desktop (1024px och uppåt)

## 🧪 Testning

Frontend använder Tailwind CSS classes som är testade och fungerar cross-browser.

För att testa applikationen:
1. Starta både backend och frontend
2. Öppna `http://localhost:5173` i webbläsaren
3. Testa registrering, inloggning, sökning och bokning

## 📝 Framtida Förbättringar

- [ ] Implementera riktig databas (MongoDB/PostgreSQL)
- [ ] Lägg till bilduppladdning för boenden
- [ ] Implementera betalning (Stripe)
- [ ] Lägg till recensioner och betyg
- [ ] E-postbekräftelser för bokningar
- [ ] Admin-panel för att hantera boenden
- [ ] Favoriter/önskelista
- [ ] Kartvyn med Google Maps
- [ ] Flerspråksstöd (i18n)
- [ ] Dark mode

## 👥 Författare

Utvecklat som en gruppuppgift för webbutvecklingskurs.

## 📄 Licens

Detta projekt är skapat för utbildningsändamål.

## 🙏 Acknowledgments

- Design inspirerad av Airbnb
- Bilder från Unsplash
- Icons från Tailwind CSS

