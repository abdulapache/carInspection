# 💳 SafePay Payment Flow Diagram

## User Journey: From Selection to Payment

```
┌─────────────────────────────────────────────────────────────────┐
│                      START: Home Page                             │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │          🎠 IMAGE CAROUSEL (Auto-rotating)                 │  │
│  │  • 4 professional car inspection images                    │  │
│  │  • Auto-rotates every 5 seconds                            │  │
│  │  • User can navigate manually with arrows/dots             │  │
│  └────────────────────────────────────────────────────────────┘  │
│                              ↓                                     │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │          PRICING SECTION (Scroll down)                     │  │
│  │  • Single Car: $6.50                                       │  │
│  │  • Two Cars: $10                                           │  │
│  │  • Premium: $12                                            │  │
│  │                                                             │  │
│  │  [Select Plan] [Select Plan] [Select Plan]                │  │
│  └────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↓
        ┌───────────────────────┴────────────────────┐
        │  User clicks [Select Plan] button          │
        └───────────────────────┬────────────────────┘
                              ↓
        ┌──────────────────────────────────────────┐
        │      PAYMENT SECTION APPEARS             │
        │  (Scrolls into view automatically)       │
        └──────────────────────────────────────────┘
                              ↓
  ┌──────────────────────────────────────────────────────┐
  │                PAYMENT OPTIONS                       │
  │                                                       │
  │  ┌────────────────────────────────────────────────┐  │
  │  │  💳 SAFEPAY (Primary Payment Method)           │  │
  │  │  ─────────────────────────────────────────     │  │
  │  │  Amount: $6.50 (auto-updated per plan)        │  │
  │  │                                                 │  │
  │  │  ┌──────────────────────────────────────────┐  │  │
  │  │  │ SafePay Secure Payment Form              │  │  │
  │  │  │ • Card Number                            │  │  │
  │  │  │ • Expiry Date                            │  │  │
  │  │  │ • CVC                                     │  │  │
  │  │  │ • Billing Address                        │  │  │
  │  │  │                                           │  │  │
  │  │  │ [Pay $6.50 with SafePay] button          │  │  │
  │  │  └──────────────────────────────────────────┘  │  │
  │  └────────────────────────────────────────────────┘  │
  │                                                       │
  │  ┌────────────────────────────────────────────────┐  │
  │  │  💳 BANK TRANSFER (Alternative)               │  │
  │  │  ─────────────────────────────────────────     │  │
  │  │  Account Holder: Danish Kaleem                │  │
  │  │  Bank: UBL                                     │  │
  │  │  IBAN: PK94UNIL0109000420546865               │  │
  │  │                                                 │  │
  │  │  [Show QR Code ▼] (collapsible)               │  │
  │  │                                                 │  │
  │  │  When clicked:                                │  │
  │  │  ┌──────────────────────────────────────────┐  │  │
  │  │  │        📱 QR CODE APPEARS               │  │  │
  │  │  │      (Scan with phone to pay)           │  │  │
  │  │  └──────────────────────────────────────────┘  │  │
  │  └────────────────────────────────────────────────┘  │
  │                                                       │
  │  Enter VIN Number: [____________]                   │
  │                                                       │
  │  [💬 I've Paid - Send Via WhatsApp] (Fallback)     │
  │                                                       │
  └──────────────────────────────────────────────────────┘
                              ↓
        ┌───────────────────────┴────────────────────┐
        │                                             │
        ↓                                             ↓
  ┌──────────────┐                           ┌──────────────┐
  │  SafePay     │                           │  Bank        │
  │  Selected    │                           │  Selected    │
  └──────┬───────┘                           └──────┬───────┘
         ↓                                          ↓
  ┌──────────────────────────┐         ┌──────────────────────────┐
  │ 1. Enter Card Details    │         │ 1. User Scans QR Code   │
  │ 2. Confirm Payment       │         │ 2. Initiates Transfer   │
  │ 3. SafePay Process       │         │ 3. Send Payment SS      │
  │ 4. Verify Amount: $6.50  │         │ 4. Enter VIN            │
  │                          │         │ 5. Send WhatsApp msg    │
  │      ✅ SUCCESS          │         │                         │
  │                          │         │  ✅ PAYMENT SENT        │
  │ Show: "Payment done"     │         │                         │
  │       "Order confirmed"  │         │ Message to WhatsApp:    │
  │                          │         │ "Payment done for..."   │
  │       [Back to Plans]    │         │ "VIN: TEST123..."       │
  └──────────────────────────┘         │                         │
         ↓                              │  [Back to Plans]        │
         │                              └──────────┬──────────────┘
         │                                         ↓
         └─────────────────────┬───────────────────┘
                              ↓
        ┌──────────────────────────────────────────┐
        │  CONFIRMATION PHASE                      │
        │  ─────────────────────────────────────   │
        │  ✓ Payment received/confirmed            │
        │  ✓ Order processing started              │
        │  ✓ Email confirmation sent               │
        │  ✓ WhatsApp notification (fallback)      │
        └──────────────────────────────────────────┘
                              ↓
        ┌──────────────────────────────────────────┐
        │  DELIVERY PHASE (20-30 minutes)          │
        │  ─────────────────────────────────────   │
        │  ✓ Inspection report created             │
        │  ✓ Review authentic verification done    │
        │  ✓ Report sent via email                 │
        │  ✓ WhatsApp notification with link       │
        └──────────────────────────────────────────┘
                              ✅
        ┌──────────────────────────────────────────┐
        │  COMPLETE: Customer has report           │
        └──────────────────────────────────────────┘
```

---

## Technical Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      CLIENT SIDE (Browser)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  HTML/CSS/JS                                                      │
│  ├─ index.html: Carousel + Payment UI                           │
│  ├─ styles.css: Carousel & SafePay styling                      │
│  └─ script.js: Carousel functions + SafePay integration         │
│                                                                   │
│  External Scripts:                                               │
│  ├─ SafePay: https://checkout.safepay.dev/checkout.js           │
│  └─ Google Tag Manager: gtm.js (AW-754453595)                   │
│                                                                   │
│  Environment Variables (from Vercel):                            │
│  └─ SAFEPAY_PUBLIC_KEY = sec_c1427cd6-...                       │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                      VERCEL DEPLOYMENT
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    PAYMENT PROCESSING                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  SafePay Payment Gateway                                          │
│  ├─ Receives payment request (amount, currency, VIN)            │
│  ├─ Processes card payment securely                             │
│  ├─ Returns success/failure status                              │
│  └─ Sends webhook notification (payment.completed)              │
│                                                                   │
│  Alternative: Bank Transfer                                      │
│  ├─ User scans QR code                                          │
│  ├─ Initiates manual bank transfer                              │
│  ├─ Sends confirmation via WhatsApp                             │
│  └─ Manual verification required                                │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                   BACKEND PROCESSING (Optional)                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Node.js Server (safepay-backend.js)                             │
│  ├─ POST /api/payments/create                                    │
│  ├─ Verifies payment with SAFEPAY_SECRET_KEY                    │
│  ├─ Creates database order record                               │
│  ├─ Sends email confirmation                                     │
│  ├─ Triggers inspection report generation                       │
│  └─ POST /api/webhooks/safepay (receives updates)               │
│                                                                   │
│  Environment Variables (Backend Only):                           │
│  ├─ SAFEPAY_SECRET_KEY (NEVER on client)                        │
│  ├─ DATABASE_URL                                                │
│  ├─ EMAIL_SERVICE_KEY                                           │
│  └─ WHATSAPP_API_KEY                                             │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                     NOTIFICATION PHASE                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Customer Notifications:                                          │
│  ├─ Email: Payment confirmation + order number                  │
│  ├─ WhatsApp: "Your inspection report is ready!"                │
│  ├─ Email: Inspection report PDF attached                       │
│  └─ Dashboard: Order status page (optional)                     │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Security Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    SECURITY ARCHITECTURE                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  PUBLIC KEY (Safe to Expose)                                      │
│  ├─ Location: Browser JavaScript (index.html, script.js)        │
│  ├─ Usage: Creating payment forms                               │
│  ├─ Access: Can be seen in page source (safe)                   │
│  ├─ Stored: Vercel Environment Variable                         │
│  └─ Value: sec_c1427cd6-ebfe-495d-93c9-aa8290d81538            │
│                                                                   │
│  SECRET KEY (Must Keep Private)                                   │
│  ├─ Location: Backend server ONLY                               │
│  ├─ Usage: Verifying payments, creating orders                  │
│  ├─ Access: Never expose in HTML/JavaScript                     │
│  ├─ Stored: Vercel Environment Variable (Backend only)          │
│  ├─ Stored: Local .env file (.gitignored)                       │
│  └─ Value: 237819f1c437a7431d148623188148e12543cdda6f53d3421...│
│                                                                   │
│  GitHub Repository                                               │
│  ├─ ✅ Code files committed (HTML, JS, CSS)                     │
│  ├─ ❌ .env NOT committed (.gitignored)                         │
│  ├─ ✅ .env.example committed (shows structure)                 │
│  └─ ✅ No sensitive keys visible in source                      │
│                                                                   │
│  Vercel Deployment                                               │
│  ├─ Environment Variables section:                              │
│  │  ├─ SAFEPAY_PUBLIC_KEY (safe to show)                        │
│  │  ├─ DATABASE_URL (backend environment)                       │
│  │  └─ Other secrets (all encrypted at rest)                    │
│  │                                                               │
│  └─ Vercel handles:                                              │
│     ├─ HTTPS/TLS encryption                                     │
│     ├─ Secure variable storage                                  │
│     ├─ Access control                                           │
│     └─ Audit logging                                            │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow: Payment to Inspection Report

```
1. USER INITIATES PAYMENT
   ↓
   VIN + Plan Selected → Script.js → SafePay Form

2. PAYMENT SUBMISSION
   ↓
   Card Details → SafePay API → Payment Processed

3. PAYMENT CONFIRMATION
   ↓
   SafePay API → Backend Webhook → Database Entry

4. ORDER CREATION
   ↓
   Database → Email Service → Send Confirmation

5. INSPECTION GENERATION
   ↓
   VIN + Data → Inspection Engine → Generate Report

6. DELIVERY
   ↓
   Report PDF → Email + WhatsApp → Customer Receives
```

---

## Fallback Flow (If SafePay Unavailable)

```
Customer clicks [Select Plan]
        ↓
Payment section appears with SafePay
        ↓
If SafePay doesn't load:
  - Show error message
  - Fallback to Bank Transfer option
  - Customer scans QR code
  - Sends payment confirmation via WhatsApp
  - Manual verification by admin
```

---

**Version:** 1.0
**Last Updated:** 2026-12-17
**Status:** Production Ready ✅
