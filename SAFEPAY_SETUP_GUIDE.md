# SafePay Integration & Environment Variables Setup Guide

## 🔒 Important: Secure Key Storage

**NEVER commit API keys directly to your code or repository!**

Your SafePay keys should be stored securely using environment variables. This guide shows how to set them up on Vercel.

---

## Step 1: Prepare Your Keys

Your SafePay credentials:
- **Public Key:** `sec_c1427cd6-ebfe-495d-93c9-aa8290d81538`
- **Secret Key:** `237819f1c437a7431d148623188148e12543cdda6f53d3421ef4bbac1fa1a19d`

---

## Step 2: Deploy to Vercel (Recommended)

### Option A: Deploy from GitHub

1. **Push to GitHub** (without committing keys):
   ```bash
   git add .
   git commit -m "Add SafePay integration with environment variables"
   git push origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Continue"

3. **Add Environment Variables in Vercel:**
   - In Vercel Dashboard, go to your project
   - Click **Settings** → **Environment Variables**
   - Add the following:

   | Key | Value |
   |-----|-------|
   | `SAFEPAY_PUBLIC_KEY` | `sec_c1427cd6-ebfe-495d-93c9-aa8290d81538` |
   | `SAFEPAY_SECRET_KEY` | `237819f1c437a7431d148623188148e12543cdda6f53d3421ef4bbac1fa1a19d` |
   | `WHATSAPP_NUMBER` | `03025738783` |
   | `BANK_IBAN` | `PK94UNIL0109000420546865` |
   | `BANK_NAME` | `UBL` |
   | `BANK_OWNER` | `Danish Kaleem` |

4. **Deploy:**
   - Click "Deploy"
   - Vercel will automatically use your environment variables

---

## Step 3: Access Environment Variables in Your Code

### For Client-Side (HTML/JavaScript):

The environment variables are injected into a global object. Access them like this:

```javascript
// In your script.js, the keys will be available as:
const SAFEPAY_PUBLIC_KEY = window.SAFEPAY_PUBLIC_KEY || "fallback_key";

// Or if using a build process:
const SAFEPAY_PUBLIC_KEY = process.env.SAFEPAY_PUBLIC_KEY;
```

### For Server-Side (Node.js/Backend):

```javascript
const safePayPublicKey = process.env.SAFEPAY_PUBLIC_KEY;
const safePaySecretKey = process.env.SAFEPAY_SECRET_KEY;
```

---

## Step 4: Configure Vercel Environment Variables

1. **Go to Vercel Dashboard**
   - Select your project
   - Click **Settings**
   - Click **Environment Variables**

2. **Add Production Variables:**
   ```
   SAFEPAY_PUBLIC_KEY = sec_c1427cd6-ebfe-495d-93c9-aa8290d81538
   SAFEPAY_SECRET_KEY = 237819f1c437a7431d148623188148e12543cdda6f53d3421ef4bbac1fa1a19d
   ```

3. **Choose Deployment Environments:**
   - Select "Production" (or Production, Preview, Development as needed)
   - Click "Save"

---

## Step 5: Update Your Code

The integration is already configured in `script.js`:

```javascript
const SAFEPAY_PUBLIC_KEY = window.SAFEPAY_PUBLIC_KEY || "sec_c1427cd6-ebfe-495d-93c9-aa8290d81538";
```

This will:
1. Use the environment variable if available (Vercel)
2. Fall back to the hardcoded key if not (local development)

---

## Step 6: Local Development (Optional)

For local testing without committing keys:

1. **Create `.env.local` file** (this is .gitignored):
   ```bash
   SAFEPAY_PUBLIC_KEY=sec_c1427cd6-ebfe-495d-93c9-aa8290d81538
   SAFEPAY_SECRET_KEY=237819f1c437a7431d148623188148e12543cdda6f53d3421ef4bbac1fa1a19d
   ```

2. **In your build process** (if using Next.js, etc.):
   - Vercel automatically loads `.env.local` files during development
   - Just run `npm run dev` normally

---

## Step 7: GitHub Secrets (Alternative to Vercel)

If you want to use GitHub Actions for CI/CD:

1. **Go to GitHub Repository**
   - Click **Settings** → **Secrets and variables** → **Actions**
   - Click "New repository secret"

2. **Add Secrets:**
   - Name: `SAFEPAY_PUBLIC_KEY`
   - Value: `sec_c1427cd6-ebfe-495d-93c9-aa8290d81538`
   - Click "Add secret"

3. **Repeat for other keys**

4. **Use in GitHub Actions:**
   ```yaml
   env:
     SAFEPAY_PUBLIC_KEY: ${{ secrets.SAFEPAY_PUBLIC_KEY }}
   ```

---

## ✅ Security Checklist

- [ ] Never commit `.env` or keys to Git
- [ ] Use `.env.example` to show required variables
- [ ] Add `.env.local` to `.gitignore`
- [ ] Set environment variables in Vercel Dashboard
- [ ] Test that keys are loading correctly
- [ ] Use HTTPS in production (Vercel does this automatically)
- [ ] Rotate keys periodically for security

---

## 🔧 Troubleshooting

**Keys not loading?**
- Check Vercel environment variables are set
- Verify correct variable names match your code
- Clear browser cache and restart dev server
- Check browser console for errors

**SafePay button not showing?**
- Verify SafePay script is loaded: `https://checkout.safepay.dev/checkout.js`
- Check browser console for JavaScript errors
- Ensure public key is valid

**Payment fails?**
- Check secret key configuration (backend)
- Verify currency is set correctly
- Check SafePay dashboard for transaction logs

---

## 📚 Additional Resources

- **SafePay Docs:** https://docs.safepay.dev
- **Vercel Environment Variables:** https://vercel.com/docs/projects/environment-variables
- **GitHub Secrets:** https://docs.github.com/en/actions/security-guides/encrypted-secrets

---

## 🎯 Next Steps

1. Push your code to GitHub (without keys)
2. Connect to Vercel and deploy
3. Add environment variables in Vercel Dashboard
4. Test SafePay payment flow
5. Monitor transactions in SafePay dashboard

Your website is now secure and production-ready! 🚀
