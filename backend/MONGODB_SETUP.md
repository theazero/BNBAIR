# MongoDB Setup Guide för BnbAir

## Steg 1: Skapa MongoDB Atlas Account (Gratis)

1. Gå till **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas/register
2. Registrera dig med Google, GitHub eller email
3. Välj den **gratis M0 tier** (Free)
4. Välj en region nära dig (t.ex. Frankfurt för Sverige)

## Steg 2: Skapa en Databas

1. Efter inloggning, klicka **"Build a Database"**
2. Välj **"M0 Free"** tier
3. Välj **Provider**: AWS
4. Välj **Region**: Frankfurt (eu-central-1) eller närmaste
5. Ge den ett namn, t.ex. **"BnbAir"**
6. Klicka **"Create Deployment"**

## Steg 3: Skapa en Databasanvändare

1. Du kommer se en popup: **"Security Quickstart"**
2. **Authentication Method**: Username and Password
3. Skapa användarnamn och lösenord (kom ihåg dessa!)
   - Exempel: `bnbair_user` / `DittStarkaLösenord123`
4. Klicka **"Create User"**

## Steg 4: Tillåt Nätverksåtkomst

1. Under **"Where would you like to connect from?"**
2. Välj **"My Local Environment"**
3. Klicka **"Add My Current IP Address"**
4. ELLER lägg till `0.0.0.0/0` för att tillåta från alla IP-adresser (under utveckling)
5. Klicka **"Finish and Close"**

## Steg 5: Hämta Connection String

1. Klicka på **"Connect"** på din databas
2. Välj **"Drivers"**
3. Välj **Driver**: Node.js
4. Kopiera **Connection String**, det ser ut så här:
   ```
   mongodb+srv://bnbair_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## Steg 6: Konfigurera Backend

1. Gå till `backend/` katalogen
2. Skapa en fil som heter `.env`
3. Lägg till följande innehåll (ersätt med dina värden):

\`\`\`env
# Server Configuration
PORT=3002
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb+srv://bnbair_user:DittStarkaLösenord123@cluster0.xxxxx.mongodb.net/bnbair?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=din-hemliga-jwt-nyckel-byt-till-något-säkert

# Frontend URL
FRONTEND_URL=http://localhost:5173
\`\`\`

**Viktigt:** 
- Byt ut `<password>` i connection string mot ditt riktiga lösenord
- Lägg till `/bnbair` efter `.mongodb.net` för att specificera databasnamnet

## Steg 7: Seedning av Databasen

Efter att `.env` är konfigurerad, fyll databasen med sample data:

\`\`\`bash
cd backend
npm run seed
\`\`\`

Du ska se:
```
✅ Connected to MongoDB
🗑️  Cleared existing listings
✅ Created 6 listings
🎉 Database seeded successfully!
```

## Steg 8: Starta Servern

\`\`\`bash
npm start
\`\`\`

Du ska se:
```
✅ MongoDB Connected: cluster0-xxxxx.mongodb.net
📦 Database: bnbair
🚀 Server is running on http://localhost:3002
```

## Felsökning

### "MongoServerError: Authentication failed"
- Kontrollera att användarnamn och lösenord är korrekta i `.env`
- Specialtecken i lösenord kan behöva URL-encodas

### "MongooseServerSelectionError: connection timed out"
- Kontrollera att din IP-adress är tilllagd i Network Access
- Eller lägg till `0.0.0.0/0` för att tillåta alla

### Connection string problem
- Se till att `/bnbair` finns efter `.mongodb.net` i din connection string
- Formatet ska vara: `mongodb+srv://user:pass@cluster.mongodb.net/bnbair?retryWrites=true`

## Granska Databasen

1. Gå tillbaka till MongoDB Atlas webbsidan
2. Klicka på **"Browse Collections"**
3. Du ska se:
   - `listings` (6 objekt)
   - `users` (kommer fyllas när användare registrerar sig)
   - `bookings` (kommer fyllas när bokningar görs)

## Nästa steg

Nu är MongoDB konfigurerat! Din BnbAir-app använder nu en riktig databas istället för in-memory storage. 

**Fördelar:**
- ✅ Data sparas mellan server-omstarter
- ✅ Professionell databashantering
- ✅ Skalbar för produktion
- ✅ Gratis för utveckling och demo

**Produktionsklart:**
När du vill deploya i produktion:
1. Skapa en ny MongoDB Atlas cluster för produktion
2. Uppdatera `MONGODB_URI` i produktionsmiljön
3. Byt `JWT_SECRET` till något säkert och unikt

