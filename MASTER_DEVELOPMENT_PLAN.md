# 🚀 MASTER DEVELOPMENT PLAN
## AutoTrust Inspect: International Vehicle History Report Platform
### USA 🇺🇸 + UK 🇬🇧

**Version**: 1.0
**Status**: Planning Phase
**Timeline**: ASAP (Weeks)
**Scope**: Full Platform with Stripe Payment Integration

---

## 📋 EXECUTIVE SUMMARY

Transform AutoTrust Inspect from a **static website** into a **premium international platform** serving USA and UK customers with:

✅ Professional website with country selector
✅ USA: VIN-based vehicle history reports ($)
✅ UK: Registration number + VIN vehicle history reports (£)
✅ User authentication & customer dashboard
✅ Admin dashboard for order & report management
✅ Stripe payment integration (USD & GBP)
✅ PDF report upload & delivery
✅ International SEO (USA/UK keywords)
✅ Mobile-responsive design

---

## 🎯 RECOMMENDED TECH STACK

### **Why Next.js + React?**
✅ Vercel-native (perfect deployment)
✅ Full-stack (frontend + API routes = backend)
✅ Database-agnostic (PostgreSQL, Supabase, Prisma)
✅ SEO-friendly (SSR/SSG)
✅ Type-safe (TypeScript)
✅ Fast development (builds, testing)
✅ Scales from MVP to enterprise

### **Full Architecture**:
```
Frontend:        React + TypeScript
Backend:         Next.js API Routes
Database:        PostgreSQL (via Prisma ORM)
Authentication:  NextAuth.js
Payments:        Stripe API
File Storage:    AWS S3 or Vercel Storage
Email:          Resend or SendGrid
Hosting:        Vercel
```

---

## 📁 PROJECT STRUCTURE (Phase 1: Setup)

```
autotrustinspect/
├── frontend/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── forgot-password/
│   │   ├── (dashboard)/
│   │   │   ├── customer/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── orders/
│   │   │   │   └── [orderId]/
│   │   │   └── admin/
│   │   │       ├── dashboard/
│   │   │       ├── orders/
│   │   │       ├── reports/
│   │   │       ├── pricing/
│   │   │       └── providers/
│   │   ├── (public)/
│   │   │   ├── page.tsx (home)
│   │   │   ├── how-it-works/
│   │   │   ├── pricing/
│   │   │   ├── features/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── faq/
│   │   │   └── [country]/
│   │   │       ├── vehicle-report/
│   │   │       ├── order/
│   │   │       └── checkout/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── vehicles/
│   │   │   ├── orders/
│   │   │   ├── payments/
│   │   │   ├── reports/
│   │   │   └── admin/
│   │   ├── components/
│   │   │   ├── CountrySelector.tsx
│   │   │   ├── VINForm.tsx
│   │   │   ├── RegistrationForm.tsx
│   │   │   ├── OrderForm.tsx
│   │   │   ├── PricingCards.tsx
│   │   │   └── [shared components]
│   │   ├── lib/
│   │   │   ├── auth.ts
│   │   │   ├── stripe.ts
│   │   │   ├── validation.ts
│   │   │   └── constants.ts
│   │   └── styles/
│   │       └── globals.css
│   ├── public/
│   ├── .env.local
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── package.json
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── docs/
│   ├── API.md
│   ├── DATABASE.md
│   ├── SETUP.md
│   └── DEPLOYMENT.md
│
└── .github/
    └── workflows/
        └── deploy.yml
```

---

## 🗄️ DATABASE SCHEMA (Prisma)

```prisma
// Users & Authentication
model User {
  id String @id @default(cuid())
  email String @unique
  password String (hashed)
  country Country
  firstName String
  lastName String
  phone String?
  verified Boolean @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  orders Order[]
  profile UserProfile?
}

model UserProfile {
  id String @id @default(cuid())
  userId String @unique
  user User @relation(fields: [userId], references: [id])
  phone String?
  address String?
  city String?
  state String?
  zipCode String?
  country String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// Vehicles & Orders
model Vehicle {
  id String @id @default(cuid())
  orderId String @unique
  order Order @relation(fields: [orderId], references: [id])
  country Country
  
  // USA Fields
  vin String?
  year Int?
  make String?
  model String?
  
  // UK Fields
  registrationNumber String?
  
  createdAt DateTime @default(now())
}

enum Country {
  USA
  UK
}

model Order {
  id String @id @default(cuid())
  customerId String
  customer User @relation(fields: [customerId], references: [id])
  country Country
  
  vehicle Vehicle?
  package Package @relation(fields: [packageId], references: [id])
  packageId String
  
  status OrderStatus @default(PENDING_PAYMENT)
  currency Currency
  totalPrice Float
  
  payment Payment?
  report Report?
  
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum OrderStatus {
  PENDING_PAYMENT
  PAYMENT_SUCCESSFUL
  REPORT_PROCESSING
  REPORT_READY
  DELIVERED
  PAYMENT_FAILED
  CANCELLED
}

enum Currency {
  USD
  GBP
}

// Packages & Pricing
model Package {
  id String @id @default(cuid())
  name String // "Basic", "Standard", "Premium"
  country Country
  currency Currency
  
  price Float
  description String
  features String[] // Array of features
  
  active Boolean @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  orders Order[]
}

// Payments
model Payment {
  id String @id @default(cuid())
  orderId String @unique
  order Order @relation(fields: [orderId], references: [id])
  
  stripePaymentIntentId String @unique
  amount Float
  currency Currency
  status PaymentStatus @default(PENDING)
  
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum PaymentStatus {
  PENDING
  SUCCEEDED
  FAILED
  CANCELLED
}

// Reports
model Report {
  id String @id @default(cuid())
  orderId String @unique
  order Order @relation(fields: [orderId], references: [id])
  
  status ReportStatus @default(PENDING)
  pdfUrl String?
  pdfSize Int?
  
  uploadedAt DateTime?
  deliveredAt DateTime?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum ReportStatus {
  PENDING
  PROCESSING
  READY
  DELIVERED
  FAILED
}

// Provider Configuration
model ProviderConfig {
  id String @id @default(cuid())
  country Country
  providerName String
  apiKey String (encrypted)
  apiSecret String? (encrypted)
  isActive Boolean @default(false)
  
  basicReportCoverage Boolean @default(false)
  standardReportCoverage Boolean @default(false)
  premiumReportCoverage Boolean @default(false)
  
  testMode Boolean @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// Email Notifications
model EmailNotification {
  id String @id @default(cuid())
  orderId String
  order Order @relation(fields: [orderId], references: [id])
  
  type NotificationType
  sentAt DateTime @default(now())
  status NotificationStatus @default(SENT)
}

enum NotificationType {
  ORDER_CONFIRMATION
  PAYMENT_RECEIVED
  REPORT_READY
  REPORT_DELIVERED
  PAYMENT_FAILED
}

enum NotificationStatus {
  SENT
  FAILED
  BOUNCED
}
```

---

## 🔄 DEVELOPMENT PHASES

### **Phase 1: Foundation (Week 1)**
- [ ] Setup Next.js project structure
- [ ] Configure Prisma + PostgreSQL
- [ ] Setup Vercel deployment
- [ ] Create database schema
- [ ] Setup authentication (NextAuth.js)
- [ ] Create basic page routing

### **Phase 2: Frontend - Public Pages (Week 2)**
- [ ] Homepage with country selector
- [ ] USA/UK-specific forms (VIN vs Registration)
- [ ] How It Works page
- [ ] Features showcase
- [ ] Pricing page (editable)
- [ ] About, Contact, FAQ pages
- [ ] Mobile responsive design

### **Phase 3: Frontend - Customer Journey (Week 2-3)**
- [ ] Vehicle details form
- [ ] Package selection
- [ ] Checkout page
- [ ] Customer authentication (login/register)
- [ ] Customer dashboard
- [ ] Order history
- [ ] Report download

### **Phase 4: Backend - Orders & Payments (Week 3-4)**
- [ ] Order creation API
- [ ] Stripe integration (test mode)
- [ ] Payment webhook handling
- [ ] Currency conversion (USD/GBP)
- [ ] Order status tracking
- [ ] Email notifications

### **Phase 5: Admin Dashboard (Week 4-5)**
- [ ] Admin authentication
- [ ] Admin dashboard overview
- [ ] Order management
- [ ] Report upload & delivery
- [ ] Pricing management
- [ ] Provider configuration
- [ ] Analytics & metrics

### **Phase 6: Polish & Deployment (Week 5-6)**
- [ ] Testing (unit, integration, e2e)
- [ ] Performance optimization
- [ ] SEO implementation (hreflang, sitemap)
- [ ] Security audit
- [ ] Error handling
- [ ] Documentation
- [ ] Production deployment

---

## 🎯 IMMEDIATE NEXT STEPS

1. **Ask clarifying question**: What's your current tech stack/environment?
2. **Setup Next.js project** from scratch or convert existing
3. **Create Git branch** for development
4. **Setup local PostgreSQL** (or use Supabase free tier)
5. **Configure environment variables**
6. **Start with Phase 1**: Foundation setup

---

## 💰 COSTS (Approximate)

| Service | Tier | Monthly |
|---------|------|---------|
| Vercel | Hobby (free) | $0 |
| PostgreSQL | Supabase Free | $0 |
| Stripe | Standard | Per transaction |
| AWS S3 | Low volume | ~$5-10 |
| Email | Resend Free | $0 |
| **Total** | | **~$5-10** |

---

## ⚠️ IMPORTANT NOTES

✅ **Do NOT:**
- Scrape GoodCar, CARFAX, AutoCheck without permission
- Claim government affiliation
- Generate fake reports
- Show credentials before they're configured

✅ **DO:**
- Use authorized data providers
- Clear disclaimers about data coverage
- Test thoroughly in both countries
- Keep API keys secure

---

## 📞 NEXT ACTION

**Please clarify:**
1. Do you have existing code/database we're upgrading?
2. What's your current tech? (Node? Python? Other?)
3. Should I start building the Next.js project now?
4. Have you configured PostgreSQL yet?

Once confirmed, I'll start **Phase 1: Foundation** immediately.

---

**Ready to build a world-class platform?** 🚀

