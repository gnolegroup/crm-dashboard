# CRM Dashboard

A modern CRM Dashboard built with Next.js 15, Tailwind CSS, and Supabase.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database**: [Supabase](https://supabase.com/)
- **Language**: TypeScript

## Features

- Dashboard overview with key metrics
- Contacts management
- Companies management
- Deals & pipeline tracking
- Activities log
- Reports & analytics
- Settings

## Getting Started

1. Clone the repo:
   ```bash
   git clone https://github.com/gnolegroup/crm-dashboard.git
   cd crm-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Supabase URL and anon key in `.env.local`.

4. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |

## Project Structure

```
app/
  page.tsx          # Dashboard overview
  contacts/         # Contacts page
  companies/        # Companies page
  deals/            # Deals & pipeline
  activities/       # Activities log
  reports/          # Reports
  settings/         # Settings
components/
  Sidebar.tsx       # Navigation sidebar
  TopBar.tsx        # Page header bar
  EmptyState.tsx    # Empty state placeholder
lib/
  supabase/
    client.ts       # Browser Supabase client
    server.ts       # Server Supabase client
```
