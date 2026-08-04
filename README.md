# Deepak Mathematics Classes - Premium Website Prototype

A premium, world-class, responsive marketing website prototype designed for **Deepak Mathematics Classes** located in Aurangabad, Bihar. This site is crafted to immediately establish trust among parents and students, matching the digital branding of India's leading educational institutions.

## 🚀 Key Features

*   **Bilingual Framework (English & Hindi-Hinglish):** Instant language toggle. Hindi translations maintain high credibility by keeping technical keywords (e.g. *Calculus, Integration, Daily Practice Sheets, IIT-JEE*) in English.
*   **Animated Math Background:** Floating LaTeX-style equations ($\sum, \int, \pi, \theta, \sqrt{x}$) reacting to hover, set against a technology-driven grid sheet.
*   **Student Analytics Dashboard Preview:** Interactive mock dashboard showing mock test analytics and syllabus trackers to demonstrate data-driven performance monitoring.
*   **Highly Credible Placeholders:** Since the institute's official logo and student photos aren't fully indexed on public channels, all topper avatars, faculty portraits, and campus galleries are styled as premium SVG-backed overlays clearly marked as **"Official Asset"**—ready to be swapped directly by the client.
*   **Production-Ready build:** Configured using Tailwind CSS v4, Framer Motion, and Lucide React, compiling cleanly without any TypeScript errors.
*   **SEO Optimized:** Full meta headers, OpenGraph social previews, Twitter cards, and Schema.org local business structured data configured in `index.html`.

---

## 🛠️ Tech Stack

*   **Core:** React 19 (TypeScript), Vite 8
*   **Styling:** Tailwind CSS v4 (with `@import` setup)
*   **Animations:** Framer Motion (staggered grid entries, floating elements, custom modals)
*   **Icons:** Lucide React (supplemented with inline SVGs for branded socials)

---

## 📁 Directory Structure

```text
deepaksir/
├── public/
│   ├── robots.txt           # Crawler instructions
│   └── sitemap.xml          # XML sitemap for SEO indexing
├── src/
│   ├── assets/              # Static assets and icons
│   ├── components/          # Reusable UI components
│   │   ├── LanguageContext.tsx # Bilingual hook provider
│   │   ├── Navbar.tsx       # Glassmorphic header
│   │   ├── Hero.tsx         # Headline, buttons, statistics
│   │   ├── About.tsx        # Deepak Sir profile & key strengths
│   │   ├── Courses.tsx      # Graded board / JEE study paths
│   │   ├── Methodology.tsx  # Daily Sheets & weekly mock steps
│   │   ├── AnalyticsPreview.tsx # Student dashboard preview
│   │   ├── Results.tsx      # Achievers list & selections
│   │   ├── Testimonials.tsx # Video modal & slider feedback
│   │   ├── Gallery.tsx      # Classroom photo grid (Lightbox)
│   │   ├── FAQ.tsx          # Interactive accordion drawer
│   │   ├── Contact.tsx      # Admission form & Map
│   │   └── Footer.tsx       # Campus directory & socials
│   ├── translations/
│   │   └── index.ts         # English/Hinglish UI copy dictionary
│   ├── App.tsx              # Application layout root
│   ├── index.css            # Tailwind theme tokens & custom scrollbars
│   └── main.tsx             # React entry mount
├── index.html               # Main webpage, SEO tags, JSON-LD Schema
├── package.json             # NPM dependencies
└── vite.config.ts           # Vite + Tailwind compiler settings
```

---

## 💻 Local Development

Follow these steps to run the project locally on your machine:

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Start development server:**
    ```bash
    npm run dev
    ```
3.  **Open browser:**
    Navigate to `http://localhost:5173` to interact with the responsive website.

---

## 📦 Production & Deployment

To compile the codebase for production:

1.  **Run compilation command:**
    ```bash
    npm run build
    ```
    This generates a static bundles directory named `dist/` containing optimized HTML, CSS, and JS.
2.  **Verify build correctness:**
    Ensure it compiles without TypeScript errors. You can preview the production bundle locally with:
    ```bash
    npm run preview
    ```
3.  **Hosting Platforms:**
    The output of `dist/` can be directly hosted on static servers:
    *   **Vercel / Netlify:** Connect your Git repository for automated continuous deployments.
    *   **GitHub Pages:** Build and deploy directly using GitHub Actions.
    *   **Shared Hosting (cPanel):** Upload the contents of the `dist/` folder directly to your server's `public_html/` root.

---

## ✉️ Verified Institute Details

The website is pre-configured with the official details of the institute:
*   **Coaching Name:** Deepak Mathematics Classes
*   **Address:** Nagabigha & Sinha College More, Aurangabad, Bihar, India — 824101
*   **Mobile / WhatsApp:** +91 99399 20975
*   **Email:** deepakmathematicsclasses@gmail.com
*   **Facebook Page:** [https://www.facebook.com/deepakmathematicsclasses](https://www.facebook.com/deepakmathematicsclasses)
*   **YouTube Channel:** [https://www.youtube.com/@deepakmathematicsclasses](https://www.youtube.com/@deepakmathematicsclasses)
