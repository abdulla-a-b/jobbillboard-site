# JobBillboard.org — setup guide

Three files: `index.html` (the site), `jobs.js` (the live job list), `CNAME` (the domain).
It is built the same way as miralooks.com: one free static site, with orders (here, job posts and applications) going through WhatsApp.

## 1. Check the settings (top of the script in `index.html`)
- `SITE_WA` — JobBillboard WhatsApp that receives job posts and reports (now 01580394344).
- `PLANS` — job post prices: Basic ৳499 / 15 days, Featured ৳1,499 / 30 days, Premium ৳2,999 / 30 days. Change prices, days or perks here.
- `PAY` — bKash / Nagad / Rocket 01534000897 and The City Bank Limited, Uttara Branch, A/C 2803311366001 (same as miralooks.com).
- `SHOW_DEMO_JOBS` — set to `false` once real jobs are live (or delete the `demo:true` lines in `jobs.js`).

## 2. Put it online free with GitHub Pages
1. github.com (account abdulla-a-b) → **New repository** → name `jobbillboard-site` → Public.
2. **Add file → Upload files**: `index.html`, `jobs.js`, `CNAME` → Commit.
3. **Settings → Pages**: Deploy from a branch → `main` / root → Save.
4. **Custom domain** = `jobbillboard.org` → tick **Enforce HTTPS** when it appears.

## 3. Point jobbillboard.org to GitHub
Open the DNS settings wherever the domain is managed (WordPress.com: Upgrades → Domains → jobbillboard.org → DNS records; Hostinger: Domains → DNS).
Remove the old `A` record for `@` and any `CNAME` for `www`, then add:

| Type  | Name | Points to             |
|-------|------|-----------------------|
| A     | @    | 185.199.108.153       |
| A     | @    | 185.199.109.153       |
| A     | @    | 185.199.110.153       |
| A     | @    | 185.199.111.153       |
| CNAME | www  | abdulla-a-b.github.io |

Note: this replaces the current WordPress site on jobbillboard.org.
If the domain is on WordPress.com and DNS editing is locked, the domain's name servers must point back to WordPress.com's own DNS first.

## 4. Daily work — publishing a job
1. An employer fills **Post a job** and sends it on WhatsApp. The message has the plan, payment method, TrxID and a last line starting `JOBDATA:`.
2. Check the money arrived (TrxID in bKash/Nagad/Rocket/bank).
3. Open `jobs.js` on GitHub (pencil icon), paste everything after `JOBDATA:` as a new line inside the list, Commit.
4. Reply to the employer: "Your job JBB-xxxxxx is live: https://jobbillboard.org/#job-JBB-xxxxxx".
Jobs hide themselves after the deadline. Delete old lines once a month.

## 5. How applications and the employer database work
- Job seekers fill a short apply card; WhatsApp or their email app opens with a fixed-format application sent straight to the employer's WhatsApp or company email. They attach their CV (PDF).
- Employers open **Employer desk**, choose their job reference, and paste the messages they receive. The desk builds the applicant table (duplicates skipped by phone number), with status (New, Shortlisted, Interview, Hired, Rejected), notes, search and **Download Excel (CSV)**.
- The desk saves on the employer's own browser. Tell employers to export regularly.
