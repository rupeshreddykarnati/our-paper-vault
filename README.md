# Our Paper Vault

A static, antique vintage romantic website built for Sneha ("my Clover") using plain HTML, CSS, and JavaScript — no database, no backend server, and no external authentication required.

## Included Files

- `index.html` — Main structure: calling-card passphrase gate, 3D vintage envelope screen, slim ribbon tab bar, all 5 tabs, note modal, and floating antique phonograph player.
- `styles.css` — Antique parchment textures, typography (`Cormorant Garamond`, `Playfair Display`, `Pinyon Script`), burgundy/gold/sepia palette, 3D envelope & mini-envelope animations, keepsake checklist styling, antique pocket-watch dials, and mahogany-and-brass phonograph design.
- `script.js` — Client-side passphrase gate (`clover30092026`), envelope animations, ribbon tab switching, 5 "Open When…" notes, `localStorage`-persisted gold clover seals for "Little Promises", exact-time live counters for "Our Time" (`30 Sep 2026, ~12:45 PM` & `19 Dec 2026, 6:02 PM`), and phonograph audio player with folder default song + custom upload + Web Audio API music-box fallback.
- `default-song.mp3` *(add your own file)* — Place your chosen song in this same folder and name it `default-song.mp3` so the phonograph plays it by default.
- `a_letter_across_time.html` — Original reference letter kept untouched.

> **Note:** Because this is a pure static site with no server, the passphrase gate (`clover30092026`) is client-side only (meant as a charming romantic keepsake gate rather than high-security authentication). Stamped promise seals persist locally in the visitor's browser via `localStorage`.

---

## How to Preview Locally

### Option 1: Easiest (Double-Click)
1. Open the project folder (`a:\our paper vault`).
2. Double-click **`index.html`** to open it in your default browser (Chrome, Edge, Safari, or Firefox).
3. Enter `clover30092026` on the calling card, then click the burgundy clover wax seal to open the envelope.

### Option 2: Using a Local Server (Optional)
If you have Python installed, open a terminal inside the project folder and run:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser. (Or in VS Code, install the **Live Server** extension, right-click `index.html`, and click **Open with Live Server**.)

---

## How to Deploy for Free

Before deploying, put these files in a folder together (you don't need to upload `a_letter_across_time.html` or `README.md`):
- `index.html`
- `styles.css`
- `script.js`
- `default-song.mp3` *(your default song — make sure to include it when uploading to Netlify/Vercel!)*

### Option A: Deploy to Netlify (Fastest — Drag & Drop)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) and sign in with a free account.
2. Drag the folder containing `index.html`, `styles.css`, and `script.js` straight onto the page.
3. Netlify gives you a live HTTPS link within seconds.
4. *(Optional)* Open **Site configuration → Change site name** to pick a sweet URL like `our-paper-vault.netlify.app`.

### Option B: Deploy to Vercel
1. Go to [https://vercel.com](https://vercel.com) and sign in with a free account (GitHub, GitLab, or email).
2. **With GitHub:** Upload `index.html`, `styles.css`, and `script.js` to a new GitHub repository, click **Add New → Project** in Vercel, import that repository, leave **Framework Preset** as **Other**, and click **Deploy**.
3. **Without GitHub (CLI):** If you have Node.js installed, run inside your project folder:
   ```powershell
   npx vercel --prod
   ```
   Follow the quick prompts, and Vercel will print your live URL.

---

## Changing the Passphrase or Default Music

- **Passphrase:** Edit `VAULT_PASSPHRASE` at the top of `script.js`.
- **Default Phonograph Song:** Drop your audio file into the same folder as `index.html` and name it **`default-song.mp3`** (or update `DEFAULT_MUSIC_FILE` and `DEFAULT_MUSIC_TITLE` at the top of `script.js` to match your filename and title).
- **Changing Songs in the Browser:** She can click **Change Song** on the antique phonograph anytime to pick any audio file from her device, and click **Default** to switch back to your default song. If `default-song.mp3` hasn't been added yet, the phonograph falls back gently to the built-in Web Audio API music-box melody.
