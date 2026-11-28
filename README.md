# 💍 Indian Wedding Invitation Website

A premium cinematic scroll-based Indian wedding invitation website built with React, TypeScript, Vite, Tailwind CSS, GSAP, and Supabase.

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure wedding details

Edit `src/config/wedding.ts` to update couple names, dates, venue, events, and photos.

### 3. Configure Supabase (optional)

Copy `.env.example` to `.env` and add your Supabase credentials. Then run `supabase-schema.sql` in Supabase SQL Editor.

### 4. Start development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

## GitHub Pages

The repository deploys automatically to GitHub Pages whenever a commit is pushed to `main`. The production site is available at:

<https://kiyotakakirito.github.io/BunnyWedsRaja/>

The Vite base path is configured for this repository, and the GitHub Actions workflow builds and publishes the `dist` folder.

## 📁 Project Structure

```
src/
├── components/       # All UI sections
├── config/
│   └── wedding.ts   # ⭐ Central wedding configuration
├── hooks/           # GSAP animation hooks
└── lib/
    └── supabase.ts  # Supabase client
```
