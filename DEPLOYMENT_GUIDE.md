# Deployment & Authentication Setup Guide (GitHub + Netlify + Decap CMS)

This project is a zero-database static web application built with Vite + React + Tailwind CSS, paired with **Decap CMS** (`/admin`) and **Netlify Identity + Git Gateway** for secure, codeless content management.

---

## 1. Repository Structure

```text
/
├── index.html                   # Main HTML entry, SEO meta tags, Schema.org JSON-LD, Identity token redirect
├── netlify.toml                 # Netlify build configuration, /admin redirects, security & cache headers
├── package.json                 # Build scripts (`npm run build` outputs to `dist/`)
├── public/
│   ├── admin/
│   │   ├── index.html           # Decap CMS + Netlify Identity portal + client-side upload validation
│   │   └── config.yml           # Decap CMS collections (properties + site settings)
│   └── uploads/                 # Media library folder for uploaded property & brand photos
└── src/
    ├── assets/images/           # Bundled static architectural & portrait assets
    ├── content/
    │   ├── properties/*.json    # Individual property listing files managed by Decap CMS
    │   └── settings/site.json   # Editable website settings & content managed by Decap CMS
    ├── components/              # Responsive UI sections, filters, cards, and detail modal
    └── utils/                   # Content loader & international WhatsApp/share helpers
```

---

## 2. Step-by-Step Deployment on GitHub & Netlify

### Step A: Push Source Code to GitHub
1. Create a new **private** or **public** repository on GitHub (e.g., `realtor-website`).
2. Push all project files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial realtor website with Decap CMS"
   git branch -M main
   git remote add origin https://github.com/<your-username>/realtor-website.git
   git push -u origin main
   ```

### Step B: Connect GitHub to Netlify (Free Hosting)
1. Log into [Netlify](https://app.netlify.com) and click **Add new site → Import an existing project**.
2. Choose **GitHub** and authorise access to your `realtor-website` repository.
3. Confirm build settings (automatically detected from `netlify.toml`):
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Click **Deploy site**. Within ~1 minute your site will be live on a free `https://<site-name>.netlify.app` URL.

### Step C: Enable Administrator Authentication (Netlify Identity + Git Gateway)
1. In your Netlify site dashboard, go to **Project configuration → Identity** and click **Enable Identity**.
2. Under **Registration preferences**, select **Invite only** (CRITICAL: prevents unauthorised public sign-ups).
3. Scroll to **Services → Git Gateway** and click **Enable Git Gateway**.
   - Netlify will prompt you to authorise GitHub so Decap CMS can commit changes to your repository on behalf of logged-in administrators.
4. Go to the **Identity** tab in Netlify, click **Invite users**, and enter the realtor's email address (and any authorised assistant emails).
5. Open the invitation email, follow the link to create a password, and you will be logged into `/admin/`.

### Step D: Before Launching Publicly
1. Log into `/admin/` and open **Website Settings & Content → General Website Settings** to update:
   - Business Name & Realtor Name
   - Telephone & WhatsApp Number (international format, e.g. `+442079460821`)
   - Email Address & Office Address
   - Social Media Links
   - Footer Availability Disclaimer (remove the sample notice once real listings are published)
2. Replace or archive (`Sold` / `Unavailable`) the starter sample properties (`RE001`–`RE007`) under **Properties** so only your genuine verified listings appear publicly.
3. Enable **Netlify Forms** notifications (in Netlify dashboard: **Forms → property-enquiry → Form notifications**) to receive email alerts whenever a visitor submits the contact form.

---

## 3. Local Development & Local CMS Testing

To run the website locally:
```bash
npm install
npm run dev
```

To also test Decap CMS locally against your local filesystem without pushing to GitHub:
1. In a second terminal, run:
   ```bash
   npx decap-server
   ```
2. Visit `http://localhost:3000/admin/` (configured via `local_backend: true` in `public/admin/config.yml`).
