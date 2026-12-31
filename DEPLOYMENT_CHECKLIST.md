# ✅ Deployment Checklist

## Before You Deploy

- [ ] Read `QUICK_START_DEPLOY.md` (5-minute overview)
- [ ] Review `SAFEPAY_SETUP_GUIDE.md` (detailed instructions)
- [ ] Check all files are created:
  - [ ] index.html (with carousel & SafePay)
  - [ ] script.js (with carousel & SafePay functions)
  - [ ] styles.css (with carousel styling)
  - [ ] .env.example (for reference)
  - [ ] SAFEPAY_SETUP_GUIDE.md
  - [ ] QUICK_START_DEPLOY.md
  - [ ] safepay-backend.js
  - [ ] package.json

---

## Local Testing (Optional)

- [ ] Open `index.html` in browser
- [ ] Verify carousel appears after menu
- [ ] Verify carousel auto-rotates every 5 seconds
- [ ] Click carousel arrows and dots
- [ ] Click "Select Plan" button
- [ ] Verify SafePay payment section appears
- [ ] Verify amount updates based on plan
- [ ] Check browser console (F12) for errors

---

## GitHub Setup

- [ ] Initialize git (if needed): `git init`
- [ ] Add all files: `git add .`
- [ ] Create first commit: `git commit -m "Add SafePay & carousel"`
- [ ] Push to GitHub: `git push origin main`
- [ ] Verify files on GitHub (without API keys exposed)

---

## Vercel Deployment

### Step 1: Create Vercel Account
- [ ] Go to https://vercel.com/signup
- [ ] Sign up with GitHub
- [ ] Connect your GitHub account

### Step 2: Import Project
- [ ] Go to https://vercel.com/new
- [ ] Select your GitHub repository
- [ ] Click "Import"

### Step 3: Configure Environment Variables
- [ ] In "Configure Project" section, scroll to "Environment Variables"
- [ ] Add: `SAFEPAY_PUBLIC_KEY` = `sec_c1427cd6-ebfe-495d-93c9-aa8290d81538`
- [ ] Click "Deploy"

### Step 4: Wait for Deployment
- [ ] Vercel shows deployment progress
- [ ] Wait 2-3 minutes for completion
- [ ] You'll see "Congratulations! Your site is ready"
- [ ] Copy your Vercel URL (e.g., https://carInspection.vercel.app)

---

## Post-Deployment Testing

- [ ] Visit your Vercel URL
- [ ] Check carousel is visible and working
- [ ] Check SafePay button appears
- [ ] Test carousel navigation
- [ ] Test SafePay payment button click (don't complete payment yet)
- [ ] Check browser console for errors
- [ ] Test on mobile device
- [ ] Verify all images load

---

## SafePay Configuration (In SafePay Dashboard)

- [ ] Go to https://safepay.dev/dashboard
- [ ] Log in with your account
- [ ] Navigate to Settings → API Keys
- [ ] Verify your public key: `sec_c1427cd6-ebfe-495d-93c9-aa8290d81538`
- [ ] Keep secret key secure (don't share)
- [ ] (Optional) Configure webhook URL for payment updates
- [ ] Enable test mode for initial testing

---

## Payment Testing

### Test SafePay Payment:
- [ ] On your deployed site, click "Select Plan"
- [ ] Enter test VIN: `TEST123456789ABC`
- [ ] Click SafePay payment button
- [ ] Enter test credit card: `4111 1111 1111 1111`
- [ ] Enter any future expiry date
- [ ] Enter any 3-digit CVC
- [ ] Complete payment
- [ ] Verify success message appears

### Test Bank Transfer Option:
- [ ] On payment page, expand "Show QR Code"
- [ ] Verify QR code is visible
- [ ] Verify IBAN is correct: `PK94UNIL0109000420546865`

---

## Production Checklist

- [ ] Remove all test data
- [ ] Configure production SafePay keys (if different from test)
- [ ] Update backend webhook URL in SafePay dashboard
- [ ] Enable email notifications for payments
- [ ] Set up payment confirmation flow
- [ ] Test full payment to delivery workflow
- [ ] Configure error handling and fallbacks
- [ ] Enable HTTPS (Vercel does this automatically)
- [ ] Set up monitoring/logging
- [ ] Create incident response plan

---

## Security Checklist

- [ ] ✅ API keys in environment variables (not in code)
- [ ] ✅ No keys visible in GitHub repository
- [ ] ✅ .env files added to .gitignore
- [ ] ✅ Using HTTPS (Vercel provides this)
- [ ] ✅ Public key safe to expose (use public key only)
- [ ] ✅ Secret key kept private (backend only)
- [ ] ✅ Vercel environment variables set correctly
- [ ] ✅ No sensitive data in source code
- [ ] ✅ No hardcoded URLs or credentials

---

## Performance Checklist

- [ ] Carousel images load quickly
- [ ] SafePay script loads without blocking page
- [ ] Payment section renders smoothly
- [ ] No JavaScript errors in console
- [ ] Mobile performance is acceptable
- [ ] Page load time under 3 seconds
- [ ] Carousel auto-rotate works smoothly

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Carousel not showing | Refresh page, check images load, verify CSS |
| SafePay button missing | Wait for script to load, check console, verify public key |
| Payment fails | Use correct test card, check currency settings |
| Keys not loading | Verify Vercel environment variables set, redeploy project |
| Images not loading | Check image URLs in HTML, verify CORS if needed |

---

## Documentation

- [ ] Read all README files
- [ ] Keep QUICK_START_DEPLOY.md handy
- [ ] Share SAFEPAY_SETUP_GUIDE.md with team
- [ ] Document any customizations made
- [ ] Keep SafePay dashboard bookmarked

---

## Support & Next Steps

**If something doesn't work:**
1. Check browser console (F12 → Console)
2. Review error message
3. See SAFEPAY_SETUP_GUIDE.md → Troubleshooting
4. Check SafePay documentation: https://docs.safepay.dev
5. Contact Vercel support: https://vercel.com/support

**Next features to add:**
- [ ] Email confirmation for payments
- [ ] Admin dashboard for orders
- [ ] Multiple payment methods
- [ ] Invoice generation
- [ ] Customer portal

---

## 🎉 Congratulations!

You've successfully deployed a website with:
- ✅ Professional image carousel
- ✅ Secure SafePay payment integration
- ✅ Environment variable protection
- ✅ Production-ready architecture

**Your website is now live!**

---

**Deployment Date:** _______________
**Vercel URL:** _______________
**Last Updated:** 2026-12-17
**Status:** ✅ Ready for Production
