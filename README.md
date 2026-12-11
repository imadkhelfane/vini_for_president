# VINI FOR PRESIDENT — CFM Club Campaign Website

> *Take the campaign seriously. Take the promises humorously.*

A full-stack presidential campaign website built for **Vini**, President of **CFM Club**, featuring an editorial broadsheet & political-poster aesthetic, custom campaign seal and wordmark, and a live **CFM Ideas Box** backed by the **Google Sheets API**.

---

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 (`Playfair Display`, `DM Sans`, `JetBrains Mono`)
- **Backend:** Next.js Route Handler (`/api/ideas`)
- **Database / Ledger:** Google Sheets API (`googleapis` with Service Account auth)
- **Deployment:** Vercel

---

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your Google Sheets credentials (see setup guide below).
   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Production build:**
   ```bash
   npm run build
   npm start
   ```

---

## Customizing Content

### 1. Replacing Vini's Photograph
By default, the site looks for Vini's real portrait at:
```text
public/images/vini-portrait.jpg
```
- Create the folder `public/images/` if it does not exist and save Vini's photo as `vini-portrait.jpg` (4:5 portrait orientation recommended, e.g., `1200x1500`).
- If you use a `.png` or `.webp` file instead, update `candidate.portraitPath` in [`src/data/campaign.ts`](src/data/campaign.ts).
- Until a photo is added, the site displays an editorial **Official Portrait Placeholder** without inventing or substituting an AI-generated face.

### 2. Updating Biography, Agenda & Campaign Promises
All campaign copy is centralized in [`src/data/campaign.ts`](src/data/campaign.ts):
- **`candidate`**: Update `name`, `position`, `organization`, `term`, or `portraitPath`.
- **`profile.biography`**: Edit the array of biography paragraphs.
- **`agenda.items`**: Edit the `01`–`05` statements under **THE PRESIDENTIAL AGENDA**.
- **`promises.items`**: Edit the playful bills under **WE HAVE A PLAN.**

### 3. Updating Meet the Team (`/team`)
All 3 executive positions (President, Vice President, and Secretary General) are centralized in [`src/data/team.ts`](file:///c:/Users/radits/Desktop/New%20folder%20(7)/src/data/team.ts):
- Update `name`, `description`, `mandate`, or `department` in `TEAM_MEMBERS`.
- Add member photographs under `public/images/team/` matching each `imagePath` (e.g., `public/images/team/vice-president.jpg`), or update `imagePath` in `src/data/team.ts`.

---

## Google Sheets Integration Setup

All submissions from **The CFM Ideas Box** (`#ideas-box`) are validated server-side and appended to a Google Sheet with these columns:

| Column | Header |
| --- | --- |
| A | `Submission ID` |
| B | `Submission Date` |
| C | `Idea Title` |
| D | `Description` |
| E | `Category` |
| F | `Name` |
| G | `Email` |

*(If row 1 of your sheet is empty, the API automatically writes the header row on the first submission.)*

### Step-by-Step Setup
1. **Create a Google Cloud Project** at [console.cloud.google.com](https://console.cloud.google.com/).
2. **Enable the Google Sheets API** under *APIs & Services → Library*.
3. **Create a Service Account** under *IAM & Admin → Service Accounts*, then generate and download a **JSON key**.
4. **Create a Google Sheet** (with a tab named `Ideas`, or customize `GOOGLE_SHEETS_SHEET_NAME`) and **Share** it with the service account's `client_email` as **Editor**.
5. **Copy the Spreadsheet ID** from the sheet URL:
   `https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`
6. **Set Environment Variables** in `.env.local` (and in Vercel Project Settings):
   - `GOOGLE_SHEETS_SPREADSHEET_ID`
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `GOOGLE_PRIVATE_KEY` (keep `\n` newline escapes intact if pasted as a single line)
   - `GOOGLE_SHEETS_SHEET_NAME` (optional, defaults to `Ideas`)

> **Note:** If credentials are not configured, `/api/ideas` returns HTTP `503` with a clear configuration message and never simulates successful storage.

---

## Security & Spam Protection

- **Server-Side Validation:** All fields (`title`, `description`, `category`, `name`, `email`) are strictly validated in `src/lib/validation.ts` and `src/app/api/ideas/route.ts`.
- **Rate Limiting:** In-memory sliding-window rate limiter (`src/lib/rate-limit.ts`) caps submissions to 5 requests per 10 minutes per IP.
- **Honeypot Protection:** A hidden `website` field catches automated form bots.
- **Zero Exposed Secrets:** Service account credentials are only read on the server.

---

## Deploying to Vercel

1. Push this repository to **GitHub**.
2. Import the repository in **Vercel**.
3. Add `GOOGLE_SHEETS_SPREADSHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, and (optionally) `GOOGLE_SHEETS_SHEET_NAME` in **Project Settings → Environment Variables**.
4. Deploy.
