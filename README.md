# Mi Roulotte Blog

Mi Roulotte is a blog I created in 2017, when I was only 14 years old, after embarking on our first long journey across France. It was during this adventure that the idea of sharing our experiences and discoveries through an online space was born. Since then, Mi Roulotte has become a place where I capture and share my travel memories, inspiring others to explore and enjoy the world around us. I invite you to join this virtual journey and immerse yourself in the wonderful stories and moments I have experienced over the years.

## 📦 Modules

This project is organized into separate repositories inside the [Mi Roulotte](https://github.com/MiRoulotte) organization:

- **`api`** → Backend API built with [Hono](https://hono.dev/), [Drizzle ORM](https://orm.drizzle.team/), and [Cloudflare Workers](https://workers.cloudflare.com/) (D1, R2, Turnstile) + [Resend](https://resend.com/) for emails.
- **`blog`** → Main public blog built with [Astro](https://astro.build/), displaying trips, stages, stories, and comments.
- **`studio`** → Admin panel built with [Angular](https://angular.dev/) and headless [Tiptap](https://tiptap.dev/) for managing trips, stages, content, media, and comments.

## ✨ Features

- 📖 Family travel blog with personal stories and experiences
- 🗺️ Documented trips with routes, stages, and photos
- 💬 Comments section for readers to share impressions
- ⚡ Responsive design with Tailwind CSS and IBM Carbon-inspired styling
- ☁️ Runs on [Cloudflare](https://cloudflare.com/) (Workers Static Assets + Service Binding to `api`)

## 🚀 Installation

1. Clone the repository:

    ```bash
    git clone https://github.com/MiRoulotte/blog.git
    cd blog
    ```

2. Install dependencies:

    ```bash
    npm install
    ```

3. Run the development server:

    ```bash
    npm run dev
    ```

4. Open `http://localhost:3000` in your browser.

## 📦 Scripts

- `npm run dev` – Start development server
- `npm run build` – Build for production
- `npm run preview` – Preview production build locally
- `npm run deploy` – Deploy production build to Cloudflare

## 📜 License

![Creative Commons License](https://i.creativecommons.org/l/by-nc-sa/4.0/88x31.png)

[Mi Roulotte](https://miroulotte.es) by Alejandro Diez Bermejo is licensed under a [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License](http://creativecommons.org/licenses/by-nc-sa/4.0/).
