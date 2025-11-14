# TypeScript Implementation - BnbAir

## ✅ Fullständig TypeScript-integration

Projektet använder nu **TypeScript** genomgående för type safety och bättre utvecklarupplevelse.

## 📊 Type Definitions

### Centrala typer (`src/types.ts`)

```typescript
// Sökfilter
export interface SearchFilters {
  where: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

// Boende/Listing
export interface Listing {
  id: number;
  city: string;
  title: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  image: string;
  amenities?: string[];
}

// Bokning
export interface Booking {
  id?: number;
  listingId: number;
  city: string;
  title: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  userId?: number | null;
  userEmail?: string;
  userName?: string;
  createdAt?: Date;
  status?: string;
}

// Användare
export interface User {
  id: number;
  email: string;
  name: string;
  password?: string;
  createdAt?: Date;
}

// Auth Response
export interface AuthResponse {
  user: Omit<User, 'password'>;
  token: string;
}
```

## 🔧 API Service med Generics

API-tjänsten använder TypeScript generics för type-safe requests:

```typescript
// Generic fetch function
async function fetchJSON<T>(url: string, options?: RequestInit): Promise<T>

// Type-safe API calls
listingsAPI.getAll() // Returns Promise<Listing[]>
listingsAPI.getById(1) // Returns Promise<Listing>
bookingsAPI.create(data) // Returns Promise<Booking>
authAPI.login(credentials) // Returns Promise<AuthResponse>
```

### Fördelar
- ✅ **Autocomplete** - IntelliSense i VS Code/Cursor
- ✅ **Type checking** - Fel upptäcks vid kompilering
- ✅ **Refactoring** - Säkrare kod-ändringar
- ✅ **Documentation** - Typer fungerar som dokumentation

## 📁 Filstruktur

```
src/
├── types.ts                    # Centrala TypeScript interfaces
├── services/
│   └── api.ts                  # Type-safe API service
├── data/
│   └── mockData.ts            # Typed mock data
├── pages/
│   ├── Home.tsx               # Type-safe components
│   ├── Results.tsx
│   ├── BookingPage.tsx
│   ├── ConfirmationPage.tsx
│   ├── MyBookingsPage.tsx
│   ├── LoginPage.tsx
│   └── RegisterPage.tsx
└── App.tsx
```

## 🎯 TypeScript Features Använda

### 1. Interfaces
Används för att definiera objektstrukturer:
```typescript
interface SearchFilters {
  where: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}
```

### 2. Optional Properties
Markeras med `?`:
```typescript
interface Booking {
  id?: number;          // Optional
  listingId: number;    // Required
  userId?: number | null; // Optional eller null
}
```

### 3. Utility Types
- `Omit<T, K>` - Exkludera vissa properties
- `Pick<T, K>` - Inkludera endast vissa properties

```typescript
// Exkludera password från User
type UserWithoutPassword = Omit<User, 'password'>;

// Skapa bokning utan system-genererade fält
Omit<Booking, 'id' | 'createdAt' | 'status'>
```

### 4. Generics
Återanvändbara type-safe funktioner:
```typescript
async function fetchJSON<T>(url: string): Promise<T> {
  // Implementation
}

// Användning
const listings = await fetchJSON<Listing[]>('/api/listings');
```

### 5. Union Types
Flera möjliga typer:
```typescript
userId?: number | null;  // Kan vara number eller null
```

### 6. Return Type Annotations
Explicit definiera vad funktioner returnerar:
```typescript
getToken(): string | null {
  return localStorage.getItem('authToken');
}

isAuthenticated(): boolean {
  return !!this.getToken();
}

logout(): void {
  localStorage.removeItem('authToken');
}
```

## 🔍 Type Safety Examples

### Component Props
```typescript
type BookingPageProps = {
  listingId: number;
  filters: SearchFilters;
  onConfirm: (booking: Booking) => void;
  onBack: () => void;
}

export default function BookingPage({
  listingId,
  filters,
  onConfirm,
  onBack,
}: BookingPageProps) {
  // TypeScript vet nu exakt vilka props som finns
}
```

### useState med Types
```typescript
const [listings, setListings] = useState<Listing[]>([]);
const [loading, setLoading] = useState<boolean>(false);
const [error, setError] = useState<string | null>(null);
```

### API Responses
```typescript
// TypeScript vet att response har user och token
const response = await authAPI.login({ email, password });
auth.setToken(response.token);    // ✅ Type-safe
auth.setUser(response.user);      // ✅ Type-safe
```

## 🚨 Error Prevention

TypeScript förhindrar vanliga fel:

```typescript
// ❌ Kompileringsfel - fel property namn
const booking: Booking = {
  listingId: 1,
  checkin: '2025-01-01',  // ❌ Ska vara 'checkIn'
}

// ❌ Kompileringsfel - fel typ
listingsAPI.getById('1');  // ❌ Ska vara number

// ✅ Korrekt
listingsAPI.getById(1);    // ✅ Type-safe
```

## 📊 Configuration

### tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

### Viktiga settings
- **strict: true** - Aktiverar alla strikta type checks
- **noUnusedLocals** - Varnar för oanvända variabler
- **noUnusedParameters** - Varnar för oanvända parametrar

## 🎓 Best Practices

### 1. Använd Interfaces för Objekttyper
```typescript
// ✅ Bra
interface User {
  id: number;
  name: string;
}

// ⚠️ Funkar men interface är bättre för objekt
type User = {
  id: number;
  name: string;
}
```

### 2. Använd Type för Unions och Aliases
```typescript
type Status = 'pending' | 'confirmed' | 'cancelled';
type ID = string | number;
```

### 3. Undvik `any`
```typescript
// ❌ Dåligt - förlorar type safety
const data: any = await fetchJSON('/api/data');

// ✅ Bra - behåller type safety
const data = await fetchJSON<MyDataType>('/api/data');
```

### 4. Använd Optional Chaining
```typescript
const userName = user?.name ?? 'Guest';
const firstBooking = bookings?.[0]?.title;
```

### 5. Type Guards
```typescript
function isBooking(obj: unknown): obj is Booking {
  return typeof obj === 'object' && obj !== null && 'listingId' in obj;
}
```

## 📈 Fördelar med TypeScript

1. **Catch Errors Early** - Hitta buggar vid utveckling, inte i produktion
2. **Better IDE Support** - Autocomplete, IntelliSense, refactoring
3. **Self-Documenting** - Typer fungerar som dokumentation
4. **Safer Refactoring** - TypeScript säkerställer att ändringar är konsekventa
5. **Team Collaboration** - Tydliga kontrakt mellan moduler

## 🔗 Resurser

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

## ✅ Status

- [x] Alla komponenter använder TypeScript
- [x] API service är type-safe med generics
- [x] Centrala types definierade i `types.ts`
- [x] Mock data konverterad från JS till TS
- [x] Inga `any` types (endast där absolut nödvändigt)
- [x] Strict mode aktiverat
- [x] Inga kompileringsfel

---

**Uppdaterad**: 14 November 2025  
**TypeScript Version**: Latest (bundled with Vite)  
**Status**: ✅ Fullständig TypeScript-implementation

