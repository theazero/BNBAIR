# BnbAir - Creative Stay Booking Platform

En fullstack webbapplikation för att boka kreativa boenden, inspirerad av Airbnb men specialiserad för konstnärer, musiker, författare och andra kreativa personer.

## Beskrivning

BnbAir är en komplett bokningsplattform som kombinerar modern frontend-teknologi med en robust backend och persistent databas. Applikationen erbjuder sökfunktionalitet, användarautentisering, bokningshantering och en responsiv design som fungerar på alla enheter.

### Slutgiltig Webbapplikation

Applikationen består av:
- 7 kompletta sidor med React Router navigation
- MongoDB Atlas databas för permanent datalagring
- JWT-baserad autentisering för säker inloggning
- RESTful API med CRUD-operationer
- Responsiv design implementerad enligt Figma-specifikation
- Type-safe kod med TypeScript i hela frontend

## Implementerade Funktioner

### Användarfunktioner
- **Sök boenden** - Filtrera på stad, datum och antal gäster
- **Boka boende** - Välj datum, antal gäster och bekräfta bokning
- **Registrera konto** - Skapa användarkonto med krypterat lösenord
- **Logga in/ut** - Säker JWT-baserad autentisering
- **Mina bokningar** - Se alla gjorda bokningar för inloggad användare
- **Bekräftelse popup** - Visuell feedback efter slutförd bokning

### Tekniska Funktioner
- **Persistent databas** - All data sparas permanent i MongoDB Atlas
- **Password hashing** - Bcrypt för säker lösenordshantering
- **Token-baserad auth** - JWT för sessionhantering
- **API integration** - Type-safe API service med generics
- **State management** - React hooks (useState, useEffect, useMemo)
- **Responsive design** - Tailwind CSS med breakpoints för alla enheter
- **Error handling** - Graceful fallbacks och felmeddelanden

## Övergripande Struktur

```
BNBAIR-main/
├── bnbair-booking/                    # FRONTEND
│   ├── src/
│   │   ├── pages/                     # 7 sidkomponenter
│   │   │   ├── Home.tsx              # Startsida med sök
│   │   │   ├── Results.tsx           # Sökresultat
│   │   │   ├── BookingPage.tsx       # Bokningssida
│   │   │   ├── ConfirmationPage.tsx  # Bekräftelse
│   │   │   ├── LoginPage.tsx         # Inloggning
│   │   │   ├── RegisterPage.tsx      # Registrering
│   │   │   └── MyBookingsPage.tsx    # Mina bokningar
│   │   ├── components/               # Återanvändbara komponenter
│   │   │   └── Header.tsx           # Navigation & user menu
│   │   ├── services/                # API kommunikation
│   │   │   └── api.ts               # Type-safe API service
│   │   ├── data/                    # Mock data
│   │   │   └── mockData.ts          # TypeScript data
│   │   ├── types.ts                 # TypeScript interfaces
│   │   ├── App.tsx                  # Huvudkomponent & routing
│   │   ├── App.css                  # Custom styles (Figma colors)
│   │   └── index.css                # Tailwind imports
│   ├── public/                       # Statiska filer
│   │   ├── artist-studio-1.jpg
│   │   ├── artist-studio-2.jpg
│   │   └── artist-studio-3.jpg
│   ├── package.json
│   └── vite.config.js
│
├── backend/                          # BACKEND
│   ├── routes/                       # API routes
│   │   ├── auth.js                  # POST /register, /login, GET /verify
│   │   ├── bookings.js              # GET /, /:id, POST /, DELETE /:id
│   │   └── listings.js              # GET /, /:id, /search
│   ├── models/                       # Mongoose schemas
│   │   ├── User.js                  # User model
│   │   ├── Listing.js               # Listing model
│   │   └── Booking.js               # Booking model
│   ├── middleware/                   # Express middleware
│   │   └── auth.js                  # JWT authentication
│   ├── config/                       # Konfiguration
│   │   └── database.js              # MongoDB connection
│   ├── scripts/                      # Utility scripts
│   │   └── seedListings.js          # Seeda initial data
│   ├── public/                       # Statiska filer (bilder)
│   ├── server.js                     # Server entry point
│   ├── .env                          # Environment variabler (EJ i Git)
│   ├── ENV_TEMPLATE.txt              # Template för .env
│   ├── MONGODB_SETUP.md              # MongoDB setup guide
│   └── package.json
│
├── README.md                         # Denna fil
├── DEPLOY.md                         # Deployment guide
└── .gitignore                        # Ignorera .env, node_modules, etc.
```

## Teknologier

### Frontend
| Teknologi | Version | Syfte |
|-----------|---------|-------|
| React | 19.1.1 | UI framework |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.1.17 | Styling |
| React Router | 7.0.0 | Navigation (7 routes) |
| Vite | 7.1.12 | Build tool & dev server |

### Backend
| Teknologi | Version | Syfte |
|-----------|---------|-------|
| Node.js | 16+ | Runtime |
| Express.js | 4.18.2 | Web framework |
| MongoDB | Atlas | Cloud databas |
| Mongoose | 8.20.0 | MongoDB ODM |
| JWT | 9.0.2 | Authentication |
| bcryptjs | 2.4.3 | Password hashing |
| CORS | 2.8.5 | Cross-origin requests |
| dotenv | 16.3.1 | Environment variabler |

## Installation & Körning

### Förutsättningar
- Node.js (v16 eller senare)
- npm eller yarn
- MongoDB Atlas konto (eller lokal MongoDB)

### 1. Backend Setup

```bash
cd backend
npm install
```

**Skapa .env fil:**
```env
PORT=3002
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bnbair?retryWrites=true&w=majority
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:5173
```

**Seeda databasen (första gången):**
```bash
npm run seed
```

**Starta backend:**
```bash
npm start
```

Backend körs på: `http://localhost:3002`

### 2. Frontend Setup

```bash
cd bnbair-booking
npm install
npm run dev
```

Frontend körs på: `http://localhost:5173`

## API Dokumentation

### Authentication Endpoints
| Method | Endpoint | Beskrivning | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Registrera ny användare | Nej |
| POST | `/api/auth/login` | Logga in | Nej |
| GET | `/api/auth/verify` | Verifiera token | Ja |

### Listings Endpoints
| Method | Endpoint | Beskrivning | Auth |
|--------|----------|-------------|------|
| GET | `/api/listings` | Hämta alla boenden | Nej |
| GET | `/api/listings/:id` | Hämta specifikt boende | Nej |
| GET | `/api/listings?city=Berlin&guests=2` | Sök boenden | Nej |

### Bookings Endpoints
| Method | Endpoint | Beskrivning | Auth |
|--------|----------|-------------|------|
| GET | `/api/bookings` | Hämta användarens bokningar | Ja |
| GET | `/api/bookings/:id` | Hämta specifik bokning | Ja |
| POST | `/api/bookings` | Skapa ny bokning | Nej* |
| DELETE | `/api/bookings/:id` | Ta bort bokning | Ja |

*Bokningar kan skapas som gäst, men kopplas till användare om inloggad

## Databas

### MongoDB Atlas Collections

**users** - Användarkonton
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

**listings** - Boenden
```javascript
{
  _id: ObjectId,
  city: String,
  title: String,
  description: String,
  pricePerNight: Number,
  maxGuests: Number,
  image: String,
  amenities: [String],
  createdAt: Date
}
```

**bookings** - Bokningar
```javascript
{
  _id: ObjectId,
  listingId: ObjectId (ref: Listing),
  userId: ObjectId (ref: User),
  city: String,
  title: String,
  checkIn: String,
  checkOut: String,
  guests: Number,
  totalPrice: Number,
  userEmail: String,
  userName: String,
  status: String,
  createdAt: Date
}
```

## Design & UX

### Figma Design Implementation
- **Färgschema**: 
  - Primary Blue: `#6B7FED`
  - Beige: `#E8DCC8`
  - Gradient: `#E8D89F` → `#9BC4BC`
  - Dark Gray: `#4A4A4A`
  - Medium Gray: `#7A7A7A`

- **Komponenter**:
  - Rundade kort (rounded-2xl)
  - Mjuka skuggor (shadow-md, shadow-lg)
  - Gradient bakgrunder
  - Hover-effekter
  - Focus states för tillgänglighet

### Responsiv Design
| Device | Breakpoint | Layout |
|--------|-----------|---------|
| Mobil | 320px+ | Single column |
| Tablet | 768px+ | 2 columns grid |
| Desktop | 1024px+ | Multi-column layouts |

## Säkerhet

- Password Hashing - bcrypt med salt rounds
- JWT Tokens - Säker sessionhantering
- CORS Configuration - Endast tillåtna origins
- Input Validation - Frontend och backend
- Environment Variables - Känslig data i .env (ej i Git)
- MongoDB Injection Protection - Mongoose escaping

## Testning

### Manuell Testning
1. Starta backend och frontend
2. Öppna `http://localhost:5173`
3. Testa följande flöden:
   - Sök boenden (stad, datum, gäster)
   - Registrera nytt konto
   - Logga in med skapat konto
   - Boka ett boende
   - Visa "Mina bokningar"
   - Logga ut
   - Testa responsiv design (mobil, tablet, desktop)

### API Testning
```bash
# Health check
curl http://localhost:3002/api/health

# Get listings
curl http://localhost:3002/api/listings

# Register user
curl -X POST http://localhost:3002/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'
```

## Screenshots & Demo

### Sidor
1. **Home** - Sökformulär + populära platser + inspiration
2. **Results** - Grid med tillgängliga boenden
3. **Booking** - Detaljerad bokningssida med datumval
4. **Confirmation** - Popup med bokningsbekräftelse
5. **Login** - Inloggningsformulär
6. **Register** - Registreringsformulär
7. **My Bookings** - Lista över användarens bokningar

## Deployment

Se `DEPLOY.md` för detaljerade instruktioner om deployment till:
- Vercel (Frontend)
- Render/Railway (Backend)
- MongoDB Atlas (Databas)

## Kravuppfyllelse

### Godkänt (G)
- Responsivt gränssnitt (mobil, tablet, desktop)
- React + Vite
- React Router (routing)
- Tailwind CSS (styling)
- React state/hooks (state management)
- Node.js/Express backend
- CRUD för boenden (läs och skapa)
- Bokningar (skapa och hämta)
- Användarkonton (registrering och inloggning)
- Frontend-backend integration

### Väl Godkänt (VG) - Bonusfunktioner
- TypeScript i hela frontend
- MongoDB Atlas (cloud databas)
- Mongoose ODM
- JWT authentication
- Password hashing
- Protected routes
- Error handling
- Figma design implementation

## Författare

Utvecklat för webbutvecklingskurs.

## Licens

Detta projekt är skapat för utbildningsändamål.

## Acknowledgments

- Design inspirerad av Figma-prototyp
- Bilder från Unsplash (Annie Spratt, Redd Francisco, Fabienne Hübener)
- MongoDB Atlas för databas hosting
- Tailwind CSS för styling framework

---

**GitHub Repository:** https://github.com/theazero/BNBAIR

**För support:** Se `backend/MONGODB_SETUP.md` för MongoDB setup
