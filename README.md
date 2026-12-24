# SkoolLabs — Custom 3D Printing Website

Complete Next.js 15 + TypeScript + Tailwind CSS + Supabase website for **SkoolLabs**.
Customers can upload DXF/STL/OBJ/3MF/STEP/CAD files, upload reference images/sketches, or contact you directly. Your official SkoolLabs logo is already included in `public/skoollabs-logo.png`.

## 1. Upload to GitHub
Unzip this folder, open a terminal inside it, and run:
```bash
git init
git add .
git commit -m "Initial SkoolLabs website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/skoollabs-website.git
git push -u origin main
```

## 2. Set Up Supabase (Free Tier — Stores Orders & Uploaded Files)
1. Create a free project at https://supabase.com.
2. Open **SQL Editor**, paste the entire contents of `supabase/schema.sql`, and click **Run**.
3. Copy your `Project URL`, `anon key`, and `service_role key` from **Project Settings → API**.

## 3. Set Up Email Alerts (Optional — Resend Free Tier)
1. Create a free account at https://resend.com and generate an API key.
2. Add `RESEND_API_KEY` and `ADMIN_NOTIFICATION_EMAIL` (your email) so you get emailed instantly whenever a customer places an order or sends a message.

## 4. Deploy Free on Vercel
1. Go to https://vercel.com → **Add New Project** → import your GitHub repo.
2. Add the environment variables from `.env.example` under **Environment Variables**.
3. Click **Deploy**.

## 5. Activate Your Private Admin Account (`/admin`)
1. Sign up once on your live site at `/my-orders` using your admin email.
2. Run this one line in Supabase **SQL Editor**:
   ```sql
   update public.profiles set role = 'admin' where email = 'your-email@gmail.com';
   ```
3. Visit `https://your-site.vercel.app/admin` to view incoming orders, download customer DXF/CAD/image files, message customers on WhatsApp in one click, and update tracking IDs.
