# Dooars Daily Basket - Super Admin Console (Web Edition)

Responsive, high-density React + Vite web application for the **Dooars Daily Basket Super Admin Portal**, designed for instant deployment on **Netlify**.

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Navigate to the web folder
cd web

# 2. Install dependencies
npm install

# 3. Start development server (Port 3000)
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## 🌐 Deploy to Netlify

### Option 1: Deploy with Netlify CLI (Recommended)

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Build the production bundle
npm run build

# 3. Deploy directly to Netlify
netlify deploy --prod --dir=dist
```

### Option 2: Deploy via GitHub / GitLab to Netlify UI

1. Push your repository to GitHub / GitLab.
2. In Netlify Dashboard, click **"Add new site"** > **"Import an existing project"**.
3. Select your repository and set the following build settings:
   - **Base directory:** `web` (or leave empty if project root is web)
   - **Build command:** `npm run build`
   - **Publish directory:** `dist` (or `web/dist`)
4. Netlify automatically detects `netlify.toml` which contains SPA rewrite rules for single-page routing:
   ```toml
   [build]
     command = "npm run build"
     publish = "dist"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

---

## 🛠️ Tech Stack & Features

- **Framework:** React 18 + Vite 6 + TypeScript
- **Styling:** Tailwind CSS + Custom "High Density" Theme (Crimson #B71C1C, Warm Light #FEF7F6, Dark Mode #181212)
- **Icons:** Lucide React
- **State Management & Persistence:** React Context + `localStorage`
- **Responsive Layout:** Adaptive sidebar for Desktop, bottom app bar for Mobile & Tablet viewports.
- **Ported Capabilities:**
  - 📊 Real-time Dashboard KPI Grid (Active Users, Partners, Gross Volume GMV, Disputes)
  - 🏪 Market Partner Management (Approvals, FSSAI verification, Suspensions, Dynamic Commissions)
  - 🚨 Live Order Escalations & Dispute Resolution (Customer Wallet Refunds, Dismissals)
  - 📢 Push Notification Broadcasts (Targeted to Users, Partners, or Fleet Riders)
  - 🏷️ Promo Code & Marketing Campaign Manager (Percentage, Caps, Expirations)
  - 📑 Enterprise Financial Ledger Audit Trail & CSV/PDF Export Generator
  - 🔐 Role-Based Super Admin Authentication Flow & Instant Demo Sign-In
