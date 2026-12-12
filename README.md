# Vasanth Kumar G — Python Full Stack Developer Portfolio

A premium, modern, 3D portfolio built with **HTML, CSS, JavaScript and Python**.

## Features
- Interactive **3D hero** (Three.js rotating wireframe geometry, orbiting ring, particle field, mouse parallax)
- Glassmorphism cards with **3D tilt** on hover, scroll-reveal animations, typing effect, tech marquee
- Sections: About, Skills, Projects, Experience, Education, Contact
- Fully responsive (mobile menu included), reduced-motion friendly
- **Python backend** (`app.py`, zero dependencies) serving the site and saving
  contact-form messages to `messages.json`

## Run it
```bash
python app.py
# open http://localhost:8000
```
No pip installs needed — Python 3.8+ only.

## Project structure
```
vasanth-kumar-portfolio/
├── index.html      # page structure & content
├── css/style.css   # premium dark theme, glassmorphism, animations
├── js/script.js    # typing effect, tilt, scroll reveal, Three.js 3D, contact form
└── app.py          # Python server + /api/contact endpoint
```

## Deploy free
- **Static only:** push to GitHub → enable GitHub Pages (or drag the folder into Netlify).
  The contact form automatically falls back to opening the visitor's email app.
- **With Python backend:** deploy to Render / Railway / PythonAnywhere with start command `python app.py`.

## Before you share it — verify these
The resume images were low-resolution, so double-check and edit if needed:
- Email: `vkofficials48@gmail.com` (in `index.html` and `js/script.js`)
- GitHub: `github.com/vasanthkumar75`
- LinkedIn: `linkedin.com/in/vasanthkumar48`
- Add your phone number and a downloadable resume PDF link if you want them public.
