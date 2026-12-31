# 🚀 Quick Start: Deploy on Vercel in 5 Minutes

## ⚡ TL;DR - Just Do These 5 Steps

### 1. Push to GitHub
```bash
cd D:\GoFinance\carInspection
git add .
git commit -m "Add SafePay & carousel"
git push
```

### 2. Go to Vercel
Visit: https://vercel.com/new

### 3. Import GitHub Repo
- Select your GitHub account
- Find `carInspection` repo
- Click "Import"

### 4. Add Environment Variables
Before deploying, in the "Configure Project" section, add:

**Key:** `SAFEPAY_PUBLIC_KEY`
**Value:** `sec_c1427cd6-ebfe-495d-93c9-aa8290d81538`

Then click "Deploy"

### 5. Wait 2 Minutes
Vercel automatically deploys. Your site will be live at:
```
https://your-project.vercel.app
```

---

## ✅ What You Should See

✅ **Carousel** - After menu, rotating car inspection images
✅ **SafePay Button** - In payment section with amount
✅ **Bank Transfer** - Alternative payment method (QR code hidden)
✅ **All working** - No errors in browser console

---

## 🔒 Important: Secret Key

The SECRET key should NEVER go on Vercel public dashboard:

**Public Key** (safe to show):
```
sec_c1427cd6-ebfe-495d-93c9-aa8290d81538
```

**Secret Key** (keep private - only on backend):
```
237819f1c437a7431d148623188148e12543cdda6f53d3421ef4bbac1fa1a19d
```

The integration is set up to use the PUBLIC key for frontend payments, so you're safe!

---

## 📱 Test on Mobile

After deployment, open on your phone:
- Carousel should auto-rotate
- SafePay button should work
- Payment should process

---

## ❓ Issues?

**Carousel not rotating?**
- Refresh page
- Check browser console (F12 → Console)

**SafePay not showing?**
- Wait 30 seconds for full page load
- Clear browser cache
- Check console for errors

**Can't see your Vercel URL?**
- Check emails for Vercel confirmation
- Go to https://vercel.com/dashboard

---

## 📚 More Info

- **Full Setup Guide:** Read `SAFEPAY_SETUP_GUIDE.md`
- **Integration Details:** Read `SAFEPAY_CAROUSEL_INTEGRATION.md`
- **Backend Template:** See `safepay-backend.js`

---

🎉 **You're done!** Your website is live with SafePay payments and image carousel!
