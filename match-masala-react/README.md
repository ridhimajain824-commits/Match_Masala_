# Match Masala — React version

This is the original **Match Masala** HTML/CSS/JavaScript website converted to **React + Vite + React Router**.
The design (CSS), layout, text, animations and features are kept the same as the original project.

## Run it on your MacBook

You need Node.js 20.19+ or 22.12+ (check with `node -v`).

```bash
cd match-masala-react
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

Other commands:

```bash
npm run build     # makes an optimised copy in dist/
npm run preview   # serves the dist/ copy locally
```

## Folder structure

```
match-masala-react/
├── index.html              Vite entry page (fonts + favicon, mounts #root)
├── package.json            dependencies and scripts
├── vite.config.js          Vite + React plugin
├── public/                 photos used by the site (aanya.jpeg, story1.jpeg ...)
└── src/
    ├── main.jsx            starts React, wraps the app in BrowserRouter
    ├── App.jsx             all the routes (one per original HTML page)
    ├── styles/
    │   ├── style1.css      the ORIGINAL stylesheet, unchanged
    │   ├── react-root.css  one small rule so React's #root wrapper doesn't change the layout
    │   └── login.css       the ORIGINAL login.css (not imported: the original never loaded it)
    ├── pages/              one component per original HTML page
    │   ├── Home.jsx            index.html
    │   ├── Explore.jsx         explore.html
    │   ├── Quiz.jsx            quiz.html
    │   ├── Profile.jsx         profile.html
    │   ├── Login.jsx           login.html
    │   ├── CreateProfile.jsx   create-profile.html (sign-up form)
    │   └── MyProfile.jsx       my-profile.html
    ├── components/         reusable pieces
    │   ├── Navbar.jsx, Footer.jsx, ThemeToggle.jsx
    │   ├── RingLoader.jsx      the 5-second ring loader (home page)
    │   ├── MatchLoader.jsx     the 5-second loader on profile pages
    │   ├── AuthGateModal.jsx   "Welcome to Match Masala" pop-up
    │   ├── StoryCard.jsx, StoryModal.jsx
    │   ├── TrendingProfileCard.jsx, ExploreProfileCard.jsx
    │   ├── ScrollToHash.jsx    scrolls to #sections and to the top on page change
    │   └── home/               the sections of the home page (Hero, Vibes, Trending...)
    ├── hooks/              reusable logic
    │   ├── useFiveSecondLoader.js   Promise + setTimeout loader
    │   ├── useTheme.js              dark / light mode, saved in localStorage
    │   └── usePageSetup.js          sets the page title and body class per page
    ├── data/               the text and profile data (copied from the original HTML)
    └── utils/
        ├── storage.js      localStorage keys and helpers
        └── links.js        placeholder-link helper and background-photo style helper
```

## Routes

| Original file          | React route               |
|------------------------|---------------------------|
| index.html             | `/`                       |
| explore.html           | `/explore`                |
| quiz.html              | `/quiz`                   |
| profile.html?id=aanya  | `/profile?id=aanya`       |
| login.html             | `/login`                  |
| create-profile.html    | `/create-profile`         |
| my-profile.html        | `/my-profile`             |

## How the main features work

**Local Storage (same keys as the original, so old accounts still work)**

- `matchMasalaAccounts`: JSON list of `{ email, password, profile }` for every account.
- `matchMasalaCurrentUser`: the logged-in email (a plain string).
- `matchMasalaProfile`: JSON of the profile form data, shown on the My Profile page.
- `theme`: `"light"` or `"dark"`.
- sessionStorage `guestSessionDismissed`: stops the welcome pop-up from returning in the same browser session.

**Promise-based loader:** `useFiveSecondLoader` creates a Promise that resolves after `setTimeout(…, 5000)`.
When it resolves, the component state changes and the loader fades out. The timer is cleared if the page is left early.

**Hooks used:** `useState` (answers, search text, filters, modal state, feedback messages),
`useEffect` (timers, body scroll lock, Escape key, scrolling to sections, quiz result scroll, storage reads),
`useRef` (quiz result element, redirect timers), `useCallback` (close story), and React Router's
`useNavigate`, `useLocation`, `useSearchParams`.

## Notes

- The original project has no backend. All data lives in the browser's localStorage, as before.
- Passwords are stored in plain text in localStorage, as in the original. This is fine for a demo but
  must NOT be used for a real website. Mention this in your viva as a known limitation.
- Small fixes compared with the original (the look is unchanged):
  - The profile-page loader is removed after 5 seconds (the original never hid it).
  - Footer "Vibe Check" and other `#quiz`-style links now open the real quiz page.
  - `#all-profiles` (used after login) scrolls to the Trending Rishtas section.
- Production builds (`npm run build`) need a host that serves `index.html` for every route
  (for example Netlify or Vercel rewrites), because the routes are client-side.

## Whiteboard topics and where they are used

| Topic | Where it is used | What it does |
|---|---|---|
| `useState()` | `Explore.jsx` (search text, active filter), `ExploreProfileCard.jsx` (heart like), `Quiz.jsx` (answers, result), `CreateProfile.jsx` (picture file, saving flag), `Login.jsx` (message), `StoriesSection.jsx` (show more) | Remembers values that change while the user uses the page |
| `useEffect()` | `useFiveSecondLoader.js` (starts the timer), `Home.jsx` (welcome pop-up after 5.2 s), `StoryModal.jsx` (locks scrolling, listens for Escape), `ScrollToHash.jsx` (scrolls to #sections), `CreateProfile.jsx` (preview of the chosen picture) | Runs code when a page opens or a value changes, and cleans up when it closes |
| `useContext()` | `context/ProfilesContext.jsx` provides the shared profile list, `createAccount`, `login`, `findProfile`; read by `TrendingSection.jsx`, `Explore.jsx`, `Profile.jsx`, `Login.jsx`, `CreateProfile.jsx` through `useProfiles()` | One shared place for signed-up people, so the home, explore and profile pages all show the same data |
| Images through `Array` (`.map`) | `TrendingSection.jsx`, `Explore.jsx`, `VibesSection.jsx`, `StoriesSection.jsx`, `StoryModal.jsx`, `HowSection.jsx`. Each item has an `image` (or `photo`), and `photoStyle()` turns it into a background | One card is drawn for each item in an array, so adding an item adds a card |
| Local Storage | `utils/storage.js` (keys and helpers), `ProfilesContext.jsx` (saves accounts and the current user), `useTheme.js` (saves dark/light) | Keeps accounts, the logged-in user, profiles and the theme after the page is closed |
| `Promise` | `hooks/useFiveSecondLoader.js` (the 5-second loader), `utils/photo.js` (reads and shrinks the uploaded picture with `FileReader` and `Image`, using `async` / `await`) | Waits for slow work to finish before continuing |

### Signup with a picture

1. On **Create my profile**, the optional **Your photo** box lets the user choose an image. A small preview appears straight away.
2. When the form is submitted, the picture is shrunk to at most 400 px and saved as a JPEG data string inside the profile (`profile.photo`). Without a picture, a coloured circle is shown instead.
3. The new account is saved to Local Storage through `createAccount()` in the context, which also rejects duplicate emails.
4. The person is listed in Trending Rishtas and Explore for **guests and other logged-in users**. They never see their own card: while logged in as that person, their card is left out.

### My Profile (own profile page with edit)

- **Navbar:** when someone is logged in, the navbar shows their picture (or first letter) and first name instead of the Login link (`components/AccountLink.jsx`). Clicking it opens `/me`.
- **`/me` (`pages/OwnProfile.jsx`):**
  - View mode: photo, name, age, city, education, bio, preferences and login email.
  - **Edit profile:** change the bio, the picture (choose a new one or remove it) and every other field. **Save changes** writes to Local Storage through `updateProfile()` in the context. **Cancel** discards the changes.
  - **Log out:** forgets the logged-in user. The account stays saved.
  - Logged-out visitors are redirected to the login page.
- **Own card:** `ProfilesContext.jsx` builds the lists from the built-in profiles plus every signed-up person except the one who is logged in. Guests see everyone who signed up.
- **Styles:** the new pieces (navbar avatar, own-profile avatar and buttons) are in `src/styles/extras.css`. The original `style1.css` is unchanged.

Topic note: `useContext()` is also used by `AccountLink.jsx` and `OwnProfile.jsx`, through `useProfiles()`.

### Wishlist (heart on Trending Rishtas)

- Clicking the ♡ on a Trending card fills it to ♥ and saves that profile's id in Local Storage under `matchMasalaWishlist` (a JSON list such as `["aanya","kabir"]`). Clicking again removes it.
- The heart does not open the profile: its click stops the card's link from being followed. It also works with the keyboard (Enter or Space).
- The list is kept in `ProfilesContext.jsx` (`wishlist`, `toggleWishlist`) and read through `useProfiles()`, so it is shared across pages.

## Running the website on several PCs (shared server)

Accounts and profiles are stored by a small server (`server/index.js`), so every PC that opens the website sees the same people. Wishlist hearts and dark-mode are still stored on each PC.

You need **two terminals** running at the same time:

```bash
# Terminal 1: the Match Masala server (stores accounts in server/data.json)
npm run server

# Terminal 2: the website
npm run dev
```

- On the same Mac: open http://localhost:5173
- On another PC on the same Wi-Fi: find the Mac's address (System Settings > Wi-Fi > Details > IP address) and open `http://<that-address>:5173`. The Mac's firewall may ask to allow incoming connections; allow them.
- The server uses only built-in Node.js modules, so `npm run server` needs no extra install.

What is shared through the server:
- sign up, log in and log out (passwords are stored as salted hashes, not plain text),
- the profile list on Trending Rishtas and Explore (refreshed when a visitor opens home or explore),
- editing the profile (bio, picture, details),
- deleting a profile (it disappears for everyone).

Accounts saved by the OLD local-only version are moved to the server the first time that person logs in (the login page does this automatically).

To put the website online for everyone, host the server and the built website together, and make `/api` go to the server (the Vite proxy only works during development).
