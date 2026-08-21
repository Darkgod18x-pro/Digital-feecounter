# Digital Fee Counter — Deploy Guide (with real backend)

Isme 4 files/folders hain:
- `index.html` → dashboard (frontend)
- `api/members.js` → backend: members ka data save/load/update/delete karta hai
- `api/settings.js` → backend: Settings (org name, currency) save karta hai
- `package.json` → backend ki zaroori dependency batata hai

**Important:** File bina backend ke bhi khulegi (local demo mode — data refresh pe reset ho jaayega, upar banner bata dega). Real, permanent storage ke liye neeche wale steps follow karo.

## Steps (Vercel — free)

1. **GitHub par upload karo**
   - Naya repo banao (e.g. `digital-fee-counter`).
   - Sab files/folders same structure mein daalo:
     ```
     index.html
     package.json
     api/
       members.js
       settings.js
     ```

2. **Vercel pe import karo**
   - vercel.com → GitHub se sign in → "Add New → Project" → apna repo import karo → "Deploy" dabao (pehli deploy backend ke bina hi ho jaayegi, koi baat nahi).

3. **Free database jodo (Vercel KV)**
   - Deploy hone ke baad, project khol ke **"Storage"** tab pe jao.
   - **"Create Database" → "KV"** select karo → naam do → **"Connect to Project"** dabao (apna project select karke).
   - Ye automatically zaroori environment variables (`KV_REST_API_URL`, `KV_REST_API_TOKEN` waghera) add kar dega — kuch manually type nahi karna.

4. **Redeploy**
   - Project ke "Deployments" tab mein jao → latest deployment ke "..." menu se **"Redeploy"** dabao (taaki naya database connect ho jaaye).

5. **Ho gaya**
   - Ab tumhara live link (jaisa `digital-fee-counter.vercel.app`) khulega to upar wala banner **"Connected to backend"** dikhayega (green dot) — matlab ab members add/edit/delete/paid-unpaid sab **permanently save** hoga, refresh ya kisi doosre device se khole pe bhi wahi data dikhega.

## Notes
- Agar KV connect na ho, site phir bhi kaam karegi — bas "local demo mode" mein (upar amber banner), data sirf usi tab/session tak rahega.
- Settings mein Organization Name aur Currency change kar sakte ho — wo bhi backend mein save hote hain agar KV connected hai.
- Free Vercel + free KV tier normal use ke liye kaafi hai.
