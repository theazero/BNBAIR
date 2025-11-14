# Deployment Guide för BnbAir

## Status: ✅ Klar att köra!

### Nuvarande serverkonfiguration

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3002

### Snabbstart

#### 1. Starta Backend

```bash
cd backend
npm start
```

Backend startar på port 3002 och exponerar följande endpoints:
- Health check: http://localhost:3002/api/health
- Listings: http://localhost:3002/api/listings
- Bokningar: http://localhost:3002/api/bookings
- Autentisering: http://localhost:3002/api/auth

#### 2. Starta Frontend

```bash
cd bnbair-booking
npm run dev
```

Frontend startar på port 5173 och är tillgänglig på http://localhost:5173

### Funktioner som fungerar

✅ **Frontend**
- React 19 med TypeScript
- Tailwind CSS för responsiv design
- React Router för navigation
- API-integration med backend

✅ **Backend**
- Express.js REST API
- JWT-baserad autentisering
- CORS-konfiguration
- In-memory databas (utveckling)

✅ **Användarflöden**
- Registrering av nya användare
- Inloggning med JWT-token
- Sökning efter boenden
- Bokning av boenden
- Visa mina bokningar

### Responsivitet

Applikationen är fullt responsiv och fungerar på:
- 📱 Mobil (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)

Tailwind CSS används genomgående med:
- Flexbox och Grid layouts
- Responsiva breakpoints (`md:`, `lg:`)
- Mobile-first approach

### API-dokumentation

Se `backend/README.md` för komplett API-dokumentation.

### Testning

1. Öppna http://localhost:5173 i webbläsaren
2. Testa registrering av ny användare
3. Logga in
4. Sök efter boenden (ex: "Berlin", "Marseille")
5. Gör en bokning
6. Visa "Mina bokningar"

### Felsökning

**Problem: Backend svarar inte**
```bash
# Kontrollera att backend körs
ps aux | grep "node.*backend"

# Starta om backend
cd backend && npm start
```

**Problem: Frontend kan inte nå backend**
- Kontrollera att backend körs på port 3002
- Kontrollera CORS-inställningar i `backend/server.js`
- Kontrollera API_URL i `bnbair-booking/src/services/api.ts`

**Problem: Port redan används**
```bash
# Hitta process på port
lsof -i :3002

# Avsluta process
kill -9 <PID>
```

### Nästa steg för produktion

1. **Databas**
   - Byt från in-memory till PostgreSQL/MongoDB
   - Implementera migrations
   - Backup-strategi

2. **Säkerhet**
   - Uppdatera JWT_SECRET i produktion
   - Implementera rate limiting
   - HTTPS
   - Input sanitization

3. **Deployment**
   - Frontend: Vercel/Netlify
   - Backend: Heroku/Railway/DigitalOcean
   - Databas: Supabase/PlanetScale

4. **Monitoring**
   - Error tracking (Sentry)
   - Analytics
   - Performance monitoring

### Kontakt

För frågor eller problem, kontakta utvecklingsteamet.

