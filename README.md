# AnHk-Photos

Anna Heck’s photo portfolio website. Started in December 2026.

> **Status:** early setup. The Next.js scaffold and a placeholder hero ring are
> in place. Fill in the sections marked _TODO_ as the project takes shape.

## Overview

A portfolio site that shows Anna Heck’s photography. Planned features:

- **Hero ring:** an animated ring of featured photos on the landing page
  (in progress on the `heroRing` branch)
- _TODO: galleries / series pages_
- _TODO: about and contact_

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) with TypeScript and React 19
- [Tailwind CSS](https://tailwindcss.com) 4 for styling
- [three.js](https://threejs.org), [@react-three/fiber](https://r3f.docs.pmnd.rs)
  and [@react-three/drei](https://drei.docs.pmnd.rs) for the 3D hero ring
- [GSAP](https://gsap.com) for animation
- _TODO: hosting_

## Getting started

You need Node.js 20 or newer.

```bash
git clone https://github.com/yujin-tw/AnHk-Photos-.git
cd AnHk-Photos-
npm install
npm run dev      # dev server at http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm start        # serve the production build
npm run lint     # ESLint
```

> **Don't put the project in a folder whose path contains `#`** (for example
> `…/#2026/…`). Next.js's bundlers read the `#` as the start of a URL
> fragment, and `npm run dev` / `npm run build` fail with errors such as
> “webpack loader path … is outside configured roots”.

## Project structure

```
.
├── public/                  # static assets served as-is
├── src/
│   ├── app/                 # App Router: layout, pages, global CSS
│   │   ├── layout.tsx
│   │   ├── page.tsx         # landing page (hero ring)
│   │   └── globals.css
│   └── components/
│       └── HeroRing.tsx     # 3D photo ring (client component)
├── AGENTS.md                # Next.js notes for AI coding agents
├── next.config.ts
└── package.json
```

Components that use three.js / `<Canvas>` need `"use client"` as their first
line, because WebGL runs only in the browser.

## Adding photos

_TODO: where images go, naming conventions, recommended sizes/formats
(e.g. WebP/AVIF), and how to add alt text and captions._

## Branches

| Branch     | Purpose                         |
| ---------- | ------------------------------- |
| `master`   | Main / production branch        |
| `heroRing` | Hero photo-ring feature work    |

## Deployment

_TODO: hosting provider and how deploys are triggered._

## License and image rights

The code license is _TODO_. All photographs are © Anna Heck, all rights
reserved. They may not be reused without permission.
