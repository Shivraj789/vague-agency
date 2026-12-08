# Deploy Vague to GitHub & Vercel (with Custom Domain)

## 1. Push to GitHub

From `/Users/shivrajsingh/.gemini/antigravity/scratch/vague-agency`:

```bash
# Using GitHub CLI (creates repo & pushes immediately)
gh repo create vague-agency --public --source=. --remote=origin --push
```

Or manually after creating an empty repo on GitHub:

```bash
git remote add origin https://github.com/YOUR_USERNAME/vague-agency.git
git branch -M main
git push -u origin main
```

---

## 2. Deploy on Vercel

1. Go to **https://vercel.com/new** and sign in with GitHub.
2. Click **Import** next to `vague-agency`.
3. Vercel automatically detects Python + `vercel.json` (`app.py`).
4. (Optional) Under **Environment Variables**, add:
   - `SITE_URL` = `https://yourdomain.com` (replace with your actual domain, used for `sitemap.xml`, `robots.txt`, and OpenGraph tags).
5. Click **Deploy**.

Or deploy straight from terminal:

```bash
npx vercel --prod
```

---

## 3. Connect Your Custom Domain on Vercel

1. Open your project in the **Vercel Dashboard** -> **Settings** -> **Domains**.
2. Type your domain (e.g. `yourdomain.com`) and click **Add** (Vercel also recommends adding `www.yourdomain.com`).
3. Update DNS records at your domain registrar (GoDaddy, Namecheap, Cloudflare, Hostinger, etc.) using the exact values Vercel shows:
   - **Root domain (`@`)**: `A` record pointing to `76.76.21.21` (or the IP shown in Vercel)
   - **`www` subdomain**: `CNAME` record pointing to `cname.vercel-dns.com`
4. Wait a few minutes for DNS propagation; Vercel automatically provisions free HTTPS/SSL.
