# Owner's Operations Manual

This guide is written for the business owner and authorised assistants. You do not need to edit any code to manage your properties, photographs, or website information.

---

## 1. How to Access the Website

Your public website lives at your Netlify address (for example, `https://your-business-name.netlify.app`, or your custom domain once connected).

Share your website link directly in your **WhatsApp bio**, **Instagram bio**, **Facebook page**, **TikTok profile**, and property flyers.

---

## 2. How to Log Into the Backend (`/admin`)

1. Open your browser and go to:  
   `https://your-website-address/admin`
2. Click **Login with Netlify Identity**.
3. Enter your authorised email address and password.
4. Once logged in, you will see two sections on the left:
   - **Properties** — manage all houses, apartments, land, commercial spaces, and short-lets.
   - **Website Settings & Content** — edit your business name, realtor bio, WhatsApp number, services, and contact details.

> **First-Time Setup:** When you receive your invitation email from Netlify, click the confirmation link inside the email to set your password. You will be taken straight to `/admin`.

---

## 3. How to Add a New Property

1. In `/admin`, click **Properties** in the left menu.
2. Click the **New Property** button.
3. Fill in the key fields:
   - **Property Reference Number**: e.g. `RE008` (no spaces).
   - **Property Title**: clear headline (e.g. `Three-Bedroom Terrace Duplex`).
   - **Availability Status**: choose `Available` (or `Reserved`).
   - **Property Category**: choose `Houses for Sale`, `Houses for Rent`, `Apartments for Rent`, `Land`, `Commercial Properties`, `Short-let`, or `Other Assets`.
   - **Transaction Type**: choose `For Sale`, `For Rent`, `For Lease`, or `Short-let`.
   - **Location fields**: Country, State, City, and Neighbourhood/Location.
   - **Price & Currency**: enter the numeric price (no commas) and select the currency. Add a **Price Period** like `/ month` or `/ night` if renting or short-letting.
   - **Short Summary** and **Full Property Description**.
   - **Bedrooms, Bathrooms, Toilets, Land Size, Building Size**: fill only the fields that apply (leave `0` or blank for Land or Commercial spaces where bedrooms do not apply).
   - **Facilities** & **Special Features**: click **Add** for each feature.
4. Upload the **Main Photograph** and any **Additional Photographs** (see Step 4 below).
5. Click **Publish** at the top of the screen.

---

## 4. How to Upload Photographs Safely

1. On the property form, click **Choose an image** under **Main Photograph** (or **Add photograph** under **Additional Photographs**).
2. Select a photo from your phone or computer:
   - **Accepted formats**: `.jpg`, `.jpeg`, `.png`, `.webp`.
   - **Recommended size**: under **2 MB** per photo (maximum 5 MB enforced automatically).
   - **Orientation**: horizontal/landscape photos look best on property cards.
3. Wait for the thumbnail preview to appear, then click **Choose selected**.

---

## 5. How to Edit an Existing Property

1. In `/admin`, click **Properties**.
2. Click the property you want to update from the list (or use the search bar at the top).
3. Update any text, description, facilities, or photographs.
4. Click **Publish** at the top right to save your changes.

---

## 6. How to Change Prices

1. Open the property under **Properties**.
2. Scroll to **Price** (and **Currency** / **Price Period** if applicable).
3. Type the updated figure (numbers only, without currency symbols or commas).
4. Click **Publish**.

---

## 7. How to Mark a Property as Sold, Rented, or Leased (Archiving)

Do **not** delete sold or rented properties—archive them instead so you keep a clean record in your backend:

1. Open the property under **Properties**.
2. Change **Availability Status** from `Available` to **`Sold`**, **`Rented`**, **`Leased`**, or **`Unavailable`**.
3. Click **Publish**.
4. Within 1–2 minutes, the property automatically disappears from your public website while remaining safely stored in `/admin` under the **Archived** filter.

---

## 8. How to Publish Changes

Every time you click **Publish** (and confirm **Publish now**), the CMS saves your update directly to GitHub and triggers Netlify to rebuild your live website automatically.

- Updates typically go live in **30 to 90 seconds**.
- Refresh your public website page to confirm your update is live.

---

## 9. How to Update Website Details (Phone, WhatsApp, Bio, Services)

1. In `/admin`, click **Website Settings & Content** → **General Website Settings**.
2. Update your **Business Name**, **Realtor Name**, **Realtor Photograph**, **Biography**, **Telephone Number**, **WhatsApp Number** (include country code, e.g. `+442079460821`), **Email**, **Office Address**, **Social Media Links**, or **Services**.
3. Click **Publish**.

---

## 10. How to Add or Remove an Authorised Assistant

Only people you explicitly invite can log into `/admin`:

1. Log into your **Netlify Dashboard** (`https://app.netlify.com`).
2. Open your website project and go to **Integrations → Identity** (or **Project configuration → Identity**).
3. To **add an assistant**: click **Invite users**, enter their email address, and send the invite. They will receive an email to set their own password.
4. To **remove an assistant**: find their email in the Identity users list, open their profile, and click **Delete user**—their access is revoked immediately.
5. Make sure Identity Registration is always set to **Invite only** (never "Open") so strangers cannot sign up.

---

## 11. How to Back Up Your Website & Photographs

Because your entire website, property records (`src/content/properties/`), settings (`src/content/settings/site.json`), and uploaded photographs (`public/uploads/`) live inside your **GitHub repository**:

- **Automatic History**: Every publish creates a permanent version snapshot in GitHub, allowing you to restore any accidental edit.
- **Monthly Local Backup**:
  1. Open your GitHub repository page in your browser.
  2. Click the green **`<> Code`** button.
  3. Click **Download ZIP**.
  4. Save that ZIP file to Google Drive, iCloud, or an external drive once a month.

---

## 12. How to Connect a Custom Domain Later

When you are ready to move from your free `*.netlify.app` subdomain to your own `.com` or local domain:

1. Purchase your domain name from any registrar (such as Cloudflare, Namecheap, or GoDaddy).
2. In your Netlify dashboard, open **Domain management → Add a domain**.
3. Enter your domain name and follow Netlify's guided DNS instructions (pointing your `A` / `CNAME` records or using Netlify DNS).
4. Once DNS propagates, click **Verify DNS** and enable the **free automatic HTTPS/SSL certificate** inside Netlify.
