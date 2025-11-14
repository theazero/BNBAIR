# BnbAir Backend API

Backend server för BnbAir bokningsapplikation.

## Installation

```bash
npm install
```

## Konfiguration

Kopiera `.env.example` till `.env` och uppdatera värdena:

```bash
cp .env.example .env
```

## Kör servern

### Development mode
```bash
npm run dev
```

### Production mode
```bash
npm start
```

Servern startar på `http://localhost:3001`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Registrera ny användare
- `POST /api/auth/login` - Logga in
- `GET /api/auth/verify` - Verifiera token

### Listings
- `GET /api/listings` - Hämta alla boenden
- `GET /api/listings/:id` - Hämta specifikt boende
- `GET /api/listings?city=Berlin&guests=2` - Sök boenden
- `POST /api/listings/search` - Avancerad sökning

### Bookings
- `GET /api/bookings` - Hämta alla bokningar (kräver autentisering)
- `GET /api/bookings/:id` - Hämta specifik bokning
- `POST /api/bookings` - Skapa ny bokning
- `DELETE /api/bookings/:id` - Ta bort bokning

## Teknologier

- **Express.js** - Web framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Databasstruktur

För utveckling används en in-memory databas. I produktion skulle detta ersättas med MongoDB, PostgreSQL eller liknande.

