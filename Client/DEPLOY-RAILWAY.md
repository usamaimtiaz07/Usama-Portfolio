# Railway par direct deploy (GitHub ke bina) – Step by step

Yeh guide **sirf Railway** use karega. GitHub par code upload nahi karenge.

---

## Step 1: Railway CLI install karo

**PowerShell** open karo aur yeh chalao:

```powershell
iwr https://railway.com/install.ps1 | iex
```

Agar yeh kaam na kare to npm se:

```powershell
npm install -g @railway/cli
```

---

## Step 2: Railway par login karo

```powershell
railway login
```

Browser khulega — wahan se apne Railway account se **login** karo. Ho gaya to terminal wapas aao.

---

## Step 3: Project folder mein jao

```powershell
cd "C:\Users\TMRC\Pictures\Usama Portfiolio\Client"
```

Yahi woh folder hai jahan `package.json`, `railway.json`, aur `server.js` hain.

---

## Step 4: Existing Railway project se link karo

Tumhara project **celebrated-gratitude** aur service **natural-magic** pehle se Railway par hai. Isi se link karna hai:

```powershell
railway link
```

- CLI tumse **project** puchega — **celebrated-gratitude** select karo.
- Phir **service** puchega — **natural-magic** select karo.

Agar `railway link` options na dikhaye to pehle yeh chalao (same folder mein):

```powershell
railway link
```

Agar project list na aaye to:

```powershell
railway whoami
```

se check karo ke login theek hai.

---

## Step 5: Code upload karo aur deploy karo

Ab same folder se:

```powershell
railway up
```

Yeh command:

- Is folder ka code Railway par **upload** karegi.
- Railway **build** run karega (`npm run build` — `railway.json` ke hisaab se).
- Phir **start** karega (`npm start` — yani `server.js`).

Pehli dafa thoda time lagega. Jab build + deploy complete ho jaye to terminal mein success dikhega.

---

## Step 6: Railway dashboard par kya karna hai

1. **Browser** mein Railway kholo: [railway.app](https://railway.app) → apna project **celebrated-gratitude** open karo.
2. **natural-magic** service par click karo.
3. Agar upar **"Apply 1 change"** ya **"Deploy"** dikhe to us par click karo taake pending change apply ho aur deploy run ho.
4. **Deployments** tab se latest deployment open karo — **View Logs** se dekh sakte ho build aur start sahi chal rahe hain ya nahi.

---

## Step 7: Public URL (domain) generate karo

1. **natural-magic** service par raho.
2. **Settings** tab par jao.
3. **Networking** section mein jao.
4. **Generate Domain** par click karo.

Tumhe ek URL milega jaise: `https://natural-magic.up.railway.app` (ya similar). Isi URL se tum apna portfolio duniya ko dekhwa sakte ho.

---

## Step 8: Site check karo

- Browser mein woh generated URL kholo.
- Portfolio sahi load ho raha hai, images/assets theek hain — yeh confirm karo.

---

## Baad mein code update kaise karna hai

GitHub use nahi kar rahe, to har baar code change ke baad:

1. Same folder mein jao:  
   `cd "C:\Users\TMRC\Pictures\Usama Portfiolio\Client"`
2. Phir chalao:  
   `railway up`

Naya deploy trigger ho jayega; same project aur same service use hoga.

---

## Short summary (kya karna hai)

| Step | Kaam |
|------|------|
| 1 | `railway login` — browser se login |
| 2 | `cd "C:\Users\TMRC\Pictures\Usama Portfiolio\Client"` |
| 3 | `railway link` — project **celebrated-gratitude**, service **natural-magic** |
| 4 | `railway up` — code upload + build + deploy |
| 5 | Dashboard → natural-magic → **Apply/Deploy** agar pending ho |
| 6 | Settings → Networking → **Generate Domain** |
| 7 | Mile hua URL browser mein khol ke check karo |

---

## Agar error aaye

- **Build fail:** Deployment logs (View Logs) mein dekho — zyada tar `npm run build` ya Node version ki wajah se hota hai. Project mein Node >= 18 hai, Railway bhi 18+ use karega.
- **Blank page:** Logs mein dekhna ke `npm start` sahi chal raha hai aur `dist/` bani hai. `railway.json` mein `buildCommand` aur `startCommand` sahi hain.
- **Port:** Railway khud `PORT` set karta hai; `server.js` usi use karta hai, kuch change karne ki zaroorat nahi.

Ab tum **start se step 1** (CLI install) karo, phir step 2 se aage badho. Agar kisi step par atak jao to exact error ya screenshot bhej dena.
