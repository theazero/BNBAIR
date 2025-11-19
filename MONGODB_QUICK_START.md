# 🚀 Snabbstart: MongoDB för BnbAir

## TL;DR - Snabbversion (10 minuter)

### 1. Skapa MongoDB Atlas Account
- Gå till: https://www.mongodb.com/cloud/atlas/register
- Registrera dig (gratis)
- Skapa en **M0 Free** databas

### 2. Få Connection String
1. Klicka "Connect" → "Drivers"
2. Kopiera connection string
3. Det ser ut så här:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/
   ```

### 3. Skapa `.env` fil
I `backend/` katalogen, skapa en fil som heter `.env`:

```env
PORT=3002
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/bnbair?retryWrites=true&w=majority
JWT_SECRET=min-hemliga-nyckel-123
FRONTEND_URL=http://localhost:5173
```

**Viktigt:** Byt ut:
- `username` → ditt MongoDB användarnamn
- `password` → ditt MongoDB lösenord
- Lägg till `/bnbair` innan `?retryWrites`

### 4. Tillåt IP-adress
I MongoDB Atlas:
- Gå till "Network Access"
- Klicka "Add IP Address"
- Lägg till `0.0.0.0/0` (tillåter alla - bra för utveckling)

### 5. Fyll Databasen
```bash
cd backend
npm run seed
```

### 6. Starta Backend
```bash
npm start
```

Om du ser:
```
✅ MongoDB Connected: cluster0...
🚀 Server is running on http://localhost:3002
```

**Då funkar det!** 🎉

---

## ❓ Problem?

**"Authentication failed"**
→ Kolla användarnamn/lösenord i `.env`

**"Connection timed out"**
→ Lägg till `0.0.0.0/0` i Network Access (MongoDB Atlas)

**"Cannot find module"**
→ Kör `npm install` i `backend/` katalogen

---

## 📖 Detaljerad Guide
Se `backend/MONGODB_SETUP.md` för steg-för-steg instruktioner med bilder.

---

## ✅ Vad är nytt med MongoDB?

**Före (In-memory):**
- Data försvinner när servern stängs av
- Bara för development/testing

**Efter (MongoDB):**
- ✅ Data sparas permanent
- ✅ Professionell databas
- ✅ Produktionsklar
- ✅ Gratis för development
- ✅ Skalbar

**Nu använder din BnbAir-app en riktig databas!** 🚀

