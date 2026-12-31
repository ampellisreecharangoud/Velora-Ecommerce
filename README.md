# VELORA: Fashion Store

VELORA is a responsive fashion shopping website for men, women, and kids. Shoppers can search, filter, and sort 44 products, save favourites, fill a cart, create a real account with Firebase, and complete a demonstration checkout.

This is a demo store. Products, prices, and ratings are samples, and no real orders or payments are taken.

**Live demo:** _add your Vercel link here after deploying_

![VELORA home page with the headline Wear Your Confidence](screenshots/home.jpg)

## Features

### Shopping

- Home page with New Arrivals, Trending Products, Best Sellers, and Special Offers
- Men's, women's, and kids' pages with 8 categories each
- Product pages with an image gallery, sizes, quantity, and related products
- Search that understands "t-shirt", "tshirt", and "t shirt", and more than one word
- Filters for category, price, and size, with four ways to sort
- Filters are kept in the page address, so they survive a refresh and can be shared

### Cart and wishlist

- Choose sizes and quantities, remove items with Undo, or clear the cart
- The same product and size is merged, and different sizes stay separate
- Subtotal, discount, delivery charge, and total are always calculated from the catalogue
- Cart and wishlist are saved in LocalStorage and stay the same in every open tab
- Move products from the wishlist to the cart

### Accounts

- Registration and login with email and password, or with Google
- Password reset by email, show or hide password, and helpful error messages
- The session is remembered after a refresh
- Passwords go straight to Firebase and are never stored by this website

### Demo checkout

- Delivery form with validation for Indian mobile numbers and PIN codes
- Cash on Delivery (demo) only, with no card or bank fields
- Confirmation page with a generated demo order ID

### Quality

- 2 product columns on phones, 3 on tablets, and 4 on laptops and desktops
- Loading skeletons, empty states, and a backup image if a photo cannot load
- Keyboard navigation, visible focus outlines, and screen reader labels

## Technology stack

| Tool | Used for |
| --- | --- |
| [React](https://react.dev) and [Vite](https://vite.dev) | Interface and build |
| [Tailwind CSS](https://tailwindcss.com) | Styling |
| [React Router](https://reactrouter.com) | Pages and links |
| [Firebase Authentication](https://firebase.google.com/docs/auth) | Accounts and login |
| React Context API | Sharing the cart, wishlist, and user between pages |
| LocalStorage | Remembering the cart and wishlist |
| [Lucide React](https://lucide.dev) | Icons |
| [Vercel](https://vercel.com) | Hosting |

The fonts are Jost and Albert Sans, bundled with the app through Fontsource.

## Screenshots

**Shop page with filters**

![Women's page with category, price, and size filters](screenshots/shop.jpg)

**Product details**

![Product page for a mustard block-print kurti](screenshots/product.jpg)

**Cart**

![Cart with three products and an order summary](screenshots/cart.jpg)

**Mobile**

<img src="screenshots/mobile.jpg" alt="Kids' page on a phone with two product columns" width="300" />

## Installation

You need [Node.js](https://nodejs.org) version 22.12 or newer.

1. Download or clone this repository, then open a terminal in the project folder.
2. Install the packages:

   ```bash
   npm install
   ```

3. Create your settings file:

   ```bash
   cp .env.example .env
   ```

4. Add your Firebase values to `.env`, as explained in the next section.
5. Start the app:

   ```bash
   npm run dev
   ```

6. Open the address shown in the terminal, usually `http://localhost:5173`.

The shop, cart, wishlist, and checkout work without Firebase. Only login and registration need it.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app for development |
| `npm run build` | Creates the production version in `dist` |
| `npm run preview` | Opens the production version on your computer |
| `npm run lint` | Checks the code for common mistakes |

## Firebase setup

Firebase Authentication is free for a project of this size. Button names in the console can change slightly over time.

1. Open the [Firebase console](https://console.firebase.google.com) and create a project. Google Analytics is not needed.
2. In the project, open **Authentication** and click **Get started**.
3. Under **Sign-in method**, enable **Email/Password**.
4. Enable **Google** as well, and choose your support email when asked.
5. Open **Project settings** (the gear icon). Under **Your apps**, click the web icon `</>`, give the app a name, and register it. Firebase Hosting is not needed.
6. Copy four values from the `firebaseConfig` code into your `.env` file. The table below shows where each one goes.
7. Open **Authentication**, then **Settings**, then **Authorized domains**. Check that `localhost` is in the list, and add it if it is missing.
8. Stop the app with Control + C and run `npm run dev` again. Vite reads `.env` only when it starts.

After deploying, add your Vercel address, such as `your-project.vercel.app`, to the same list. Google login does not work on addresses that are not listed.

## Environment variables

| Variable | Value in `firebaseConfig` |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_APP_ID` | `appId` |
| `VITE_USE_AUTH_EMULATOR` | Leave as `false`. It is only for testing with the Firebase emulator. |

Your real `.env` file is listed in `.gitignore`, so it is not uploaded to GitHub.

## Folder structure

```text
VELORA-Fashion-Store/
├── public/                  Browser tab icon
├── screenshots/             Images used in this README
├── src/
│   ├── assets/              Backup image
│   ├── components/          Reusable parts, such as Navbar and ProductCard
│   ├── context/             Shared state
│   │   ├── AuthContext.jsx      Who is logged in
│   │   ├── CartContext.jsx      Cart items and totals
│   │   ├── ToastContext.jsx     Pop-up messages
│   │   └── WishlistContext.jsx  Saved products
│   ├── data/                Products, shop rules, and Indian states
│   ├── hooks/               Reusable logic for forms, filters, and storage
│   ├── pages/               One file for each page
│   ├── services/            All Firebase code
│   ├── utils/               Prices, filters, validation, and order IDs
│   ├── App.jsx              Routes and providers
│   ├── index.css            Colours, reusable styles, and animations
│   └── main.jsx             Starts React
├── .env.example             Template for your settings
├── vercel.json              Makes page refreshes work on Vercel
└── package.json
```

## How it works

1. **Products** live in `src/data/products.js`. Discounts are calculated from the two prices, never typed in.
2. **`CartContext`** stores only the product ID, size, and quantity. Prices are looked up in the catalogue every time, so a saved cart can never show an old price.
3. **`calculateTotals`** in `src/utils/pricing.js` works out every amount. The cart, checkout, and confirmation pages all use it.
4. **`useProductFilters`** reads the filters from the page address and returns the matching products.
5. **`AuthContext`** listens to Firebase. When someone logs in or out, every page updates.

Delivery costs ₹79 and is free on orders of ₹999 or more. Both values are in `src/data/site.js`.

## Deployment on Vercel

1. Push the project to GitHub.
2. Open Vercel's [New Project page](https://vercel.com/new) and import the repository.
3. Check that the framework preset is **Vite**.
4. Under **Environment Variables**, add the four `VITE_FIREBASE_` values from your `.env` file.
5. Click **Deploy**.
6. Add the new address to **Authorized domains** in Firebase, so Google login works.

If you add or change environment variables later, redeploy the project. They are read only while building.

## Photo credits

All photos are from [Pexels](https://www.pexels.com) and are used under the [Pexels License](https://www.pexels.com/license/). The `photo` number of each product in `src/data/products.js` is its Pexels ID, so photo `1656684` is at `https://www.pexels.com/photo/1656684/`. The people and brands in the photos do not endorse this project.

## Author

**Ampelly Sri Charan Goud**

GitHub: [ampellisreecharangoud](https://github.com/ampellisreecharangoud)
