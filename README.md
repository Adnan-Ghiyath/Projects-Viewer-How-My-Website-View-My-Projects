# 🌟 Projects Portfolio — Supabase Powered

A personal portfolio website that dynamically fetches and displays projects from a **Supabase** cloud database, with smart LocalStorage caching for instant load on repeat visits.

---

## ✨ Features

- ☁️ **Supabase Backend** — Fetches projects from a real cloud database
- ⚡ **Smart Caching** — Compares old vs new project count, only re-fetches when needed
- 💾 **LocalStorage** — Saves projects locally for instant display on next visit
- 🏷️ **Tech Tags** — Each project supports an array of technology tags
- ⭐ **Featured Badge** — Highlights featured projects with a special badge
- 🔗 **Preview + Source** — Live preview and GitHub source links per project
- 🎨 **Modern UI** — Smooth hover effects, animations, and gradient design
- 📱 **Responsive** — 1 → 2 → 3 column grid adapts to all screen sizes

---

## 🚀 How to Use

1. Clone the repository:
   ```bash
   git clone https://github.com/Adnan-Ghiyath/Certificate-generator.git
   ```
2. Open `config.js` and enter your own Supabase credentials:
   ```js
   export const SUPABASE_URL = "your_supabase_url";
   export const SUPABASE_KEY = "your_supabase_key";
   export const TABLE_NAME = "Projects";
   ```
3. Make sure your Supabase `Projects` table has these columns:

   | Column | Type | Description |
   |--------|------|-------------|
   | `id` | int | Unique identifier |
   | `Name` | text | Project name |
   | `Title` | text | Project description |
   | `SubTitle` | json | Array of tech tags |
   | `Img` | text | Project image URL |
   | `Wep_PreviewBTN` | text | Live preview URL |
   | `Git_PreviewBTN` | text | GitHub repo URL |
   | `is_featured` | boolean | Mark as featured? |

4. Open `index.html` in your browser — no server needed

---

## 📁 Project Structure

```
index.html          # Main page (HTML + RTL Arabic layout)
Style.css           # All styles and animations
main.js             # App entry point
config.js           # Supabase configuration
get-project.js      # Fetch projects from Supabase API
show-projects.js    # Render project cards into the DOM
save-projects.js    # Read/write projects from LocalStorage
```

---

## ⚙️ How It Works

```
Page loads
      ↓
checkNewProject() → compare LocalStorage count vs Supabase count
      ↓
New projects found → getAllProjects() → fetch from Supabase
No new projects   → load from LocalStorage (instant)
      ↓
ShowProjects → render project cards in the DOM
      ↓
SaveProjects → cache results in LocalStorage for next visit
```

**Key concepts used:**
- ES Modules (`import` / `export`)
- Supabase REST API (no SDK — raw `fetch()`)
- LocalStorage for offline-first caching
- OOP with classes (`GetProject`, `ShowProjects`, `SaveProjects`)

---

## ⚠️ Security Note

> `config.js` contains your Supabase public key. Since this is a **publishable key** it is safe for client-side use, but make sure your Supabase Row Level Security (RLS) policies are configured correctly before going public.

---

## 🛠️ Built With

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white)

- Vanilla JavaScript (ES Modules)
- Supabase REST API (no client library)
- LocalStorage caching
- CSS Animations + RTL layout

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> Made with ❤️ by [Adnan-Ghiyath](https://github.com/Adnan-Ghiyath)
