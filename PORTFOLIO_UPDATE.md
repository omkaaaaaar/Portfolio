# Task: update my portfolio to match my new resume

You are a senior front-end developer and UI/UX designer. Update this static portfolio (plain HTML, CSS, JavaScript, deployed on Vercel). The result must look like the SAME site, only cleaner, current and professional.

## Before editing
1. Read `index.html`, `style.css`, `mediaqueries.css`, `script.js`, `README.md` and list `assets/`.
2. Create a branch `portfolio-update`. Do not push or deploy.
3. Give me a short plan, then carry it out.

## Hard rules
- No frameworks, libraries, build step or npm packages.
- Keep the theme: Poppins, white background, black headings, grey `rgb(85,85,85)` body text, dark `rgb(53,53,53)` buttons and borders, light `rgb(163,163,163)` card borders, `rgb(250,250,250)` card fill, pill buttons, rounded cards, the small-label + large-title section headings, and the current hero layout.
- No gradients, dark mode, particles, typing effects, scroll animations, skill bars or new colors.
- Use ONLY the content in this file. Do not invent links, metrics, dates, technologies or descriptions.
- Do not put my phone number on the page.
- Keep existing photos. Do not generate or download images.

## Content

### Head
- Title: `Omkar Patkar | Python Developer & AI/ML Engineer`
- Meta description: `Omkar Patkar, Python developer and AI/ML engineer building REST APIs, backend applications, machine learning pipelines and LLM-powered tools.`
- Add Open Graph title, description and url (`https://omkaaaaaar.vercel.app`), and a simple inline SVG "OP" favicon in the existing dark color.

### Links
- Email: `omkarpatkarr@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/patkaromkar/` (replaces the old `omkar-patkar-ab8a74343` profile URL everywhere; leave old LinkedIn *post* URLs unchanged)
- GitHub: `https://github.com/omkaaaaaar`
- Resume: `assets/resume.pdf`, button label `Download Resume`, using a real `<a download="Omkar_Patkar_Resume.pdf">`

### Section order and navigation
Hero, About (with Education and GitHub contributions), Skills, Experience, Projects, Certificates, Contact.
Desktop nav, mobile menu and footer nav all list: About, Skills, Experience, Projects, Certificates, Contact.
The Skills section currently has `id="experience"`. Rename it to `id="skills"` and give the new Experience section `id="experience"`. Update every link and CSS selector to match.

### Hero
- "Hello, I'm" / "Omkar Patkar" / "Python Developer & AI/ML Engineer"

### About
> I'm a Python developer and AI/ML engineer with a B.E. in Artificial Intelligence & Data Science (2026). I build REST APIs, backend applications, machine learning pipelines and LLM-powered tools using Django, FastAPI, Scikit-learn, PyTorch and LangChain. I've built a RAG chatbot and a multi-model trading signal system, and led a team of 4 to 1st place among 1,250+ participants in a 24-hour hackathon.

Education card: **B.E., Artificial Intelligence & Data Science**, Konkan Gyanpeeth College of Engineering (University of Mumbai), 2022 – 2026, CGPA 7.39

### Skills
Six cards in a grid (3 columns desktop, 2 tablet, 1 mobile), skills shown as small outlined tags. Remove the "Experienced / Intermediate / Basic" labels.
- **Languages:** Python, SQL, JavaScript, HTML, CSS, Java (basic)
- **Backend & APIs:** Django, Django REST Framework, FastAPI, RESTful API design, Pydantic
- **Databases:** PostgreSQL, MySQL, MongoDB, SQLite, NeonDB
- **ML & Deep Learning:** Regression, Classification, CNNs, RNNs, Scikit-learn, XGBoost, Random Forest, PyTorch, OpenCV, YOLOv8, Pandas, NumPy
- **NLP & GenAI:** NLP (sentiment analysis), OpenAI API, Ollama (local LLMs), LangChain, RAG, Prompt Engineering, Hugging Face
- **Tools & DevOps:** Git, GitHub, Docker, Pytest, Jupyter, Vercel, Render

### Experience (new section)
A clean vertical list of two cards, newest first, with role and company on the left and dates on the right (stacked on mobile).

**Software Development Intern**, SR NEXT, September 2026 – November 2026
Python, Pandas, ML/NLP
- Developed an AI-powered Instagram influencer analytics system for content classification, engagement prediction and influencer ranking.
- Built a dataset of 2,000+ influencers and Instagram pages covering engagement, niche, posting frequency, hashtags, content themes and public contact data.
- Automated the data pipelines and visualizations behind category insights and influencer ranking.

**Full Stack Developer Intern**, AI Variant, March 2026 – June 2026
Java, JavaScript, MySQL, REST APIs, Git
- Built and deployed full-stack web applications with a Java backend, JavaScript frontend and MySQL database, including RESTful APIs and database integrations.
- Debugged and tested features in an agile team, using Git for version control and collaboration.

### Projects
Replace the current project cards with these three, in this order. Equal-height cards, buttons aligned at the bottom, 3 columns on desktop and 1 on mobile. Each card: title, 2–3 bullets, tech tags, buttons.

**1. Telemedicine Platform**
Badge: `1st Place · 24-hr International Hackathon`
- Led a team of 4 to ship the platform in 24 hours, winning 1st place among 1,250+ participants.
- Built a RAG chatbot with LangChain and Ollama that answers queries from platform-specific information.
- Built role-based dashboards for patients, doctors and pharmacists, plus pharmacy inventory search designed for low-bandwidth rural access.

Tags: LangChain, Ollama, RAG, LLM
Button: `LinkedIn Post` → `[PASTE URL]`

**2. AI-Powered Multi-Model Quantitative Trading System**
- Combines FinBERT news sentiment, candlestick patterns and technical indicators (RSI, MACD, Supertrend, ADX) into BUY/SELL/NEUTRAL signals every 60 seconds for a watchlist of 5–8 stocks.
- Ensemble of 3 AI/quant models with confidence-weighted aggregation, agreement analysis and risk estimation.
- Real-time OHLCV data from the Zerodha Kite Connect API, with signals stored in SQLite.

Tags: Python, FinBERT, NLP, Kite Connect API, SQLite
No buttons.

**3. SalesGyan: E-commerce Sales Prediction**
- ML forecasting pipeline with automated preprocessing and interactive prediction dashboards.
- Random Forest and XGBoost models, with the pipeline tested using Pytest.
- Handles CSV/Excel uploads of 10K+ rows with input validation and cut manual sales analysis effort by about 60%.

Tags: Python, Pandas, Scikit-learn, XGBoost, Random Forest, Pytest
Buttons: `GitHub` and `LinkedIn Post`, reusing the two existing SalesGyan URLs in `index.html`. Do not call the post a "Live Demo".

**Project images:** use images only if all three projects have one (`assets/project-1.png` for SalesGyan, `assets/project-telemedicine.png`, `assets/project-trading.png`). Otherwise make all three cards text-only. No broken or placeholder images.

**Missing URL:** if `[PASTE URL]` has not been replaced, leave that button out and tell me.

### Certificates
Keep the three existing cards, images and URLs. Titles:
- Django REST API Bootcamp (Udemy)
- Masters in Gen AI (Udemy)
- Python Bootcamp (GeeksforGeeks)

Match each title to its current URL carefully.

### Contact and footer
Keep the current design. Footer: `© 2026 Omkar Patkar. All Rights Reserved.`

## Fix these existing problems
- Remove the GitHubCalendar CSS and scripts from `index.html` and `script.js` (the `.calendar` element does not exist and the proxy is unreliable). Keep the `ghchart.rshah.org` chart image and keep `toggleMenu()`.
- Fix invalid HTML: the stray unclosed `<article>`, and `<li>` elements in the mobile menu without a `<ul>`. Use one `<h1>`, then `<h2>` and `<h3>` in order.
- Replace clickable `<img>` and `onclick="location.href"` navigation with real `<a>` elements styled the same. External links get `target="_blank" rel="noopener noreferrer"`.
- Make the hamburger a `<button>` with `aria-label` and `aria-expanded`. The menu must fit all six links without clipping, close after a link is tapped, and hide its links from keyboard focus when closed.
- Fix alt text (one says "John Doe"), and add visible `:focus-visible` styles and `prefers-reduced-motion` support.
- Clean the CSS: remove nested and duplicate media queries, duplicate and unused rules, unnecessary `!important`, invalid values (`background: (250,250,250)`, `transition: all 0.3` without `s`).
- Remove fixed `vh` section heights and negative-margin hacks that cause gaps or overflow. Use consistent section spacing, a max content width of about 1100px, and `box-sizing: border-box` globally.
- Keep responsive rules in `mediaqueries.css`.
- Update `README.md` to match the new sections, projects and links.

## Verify before saying you are done
Run real checks and report each as pass, fail or not checked. Never report a check you did not run.
1. Every `href="#..."` matches an existing id, and every local file path exists.
2. HTML has no unclosed tags or duplicate ids.
3. No leftovers: `John Doe`, `ab8a74343/"` as a profile link, `GitHubCalendar`, `Pursuing`, `2024`, `Full Stack Developer` as the hero title.
4. All text, dates and numbers match this file exactly.
5. If you have a browser tool, check widths 360, 768, 1024 and 1440px for horizontal scroll, overlap and menu behavior. If not, say so and give me a manual checklist.
6. Show `git diff --stat` and summarize what changed and anything you need from me.
