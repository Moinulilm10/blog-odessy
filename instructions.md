# Project: ZenBlog - Premium Full-Stack Blog Management System

## Role

Act as a Senior Full-Stack Software Engineer and Lead UI/UX Designer. Your goal is to build a high-end, production-ready Blog Management Application using Next.js (App Router) for the frontend, Node.js/Express for the backend, MongoDB for data persistence, and Firebase for authentication.

## Tech Stack

- **Frontend:** Next.js 14+ (App Router, TypeScript)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM, Prisma ORM
- **Authentication:** Firebase Auth (Email/Password + Google)
- **State Management:** React Context API for Auth State
- **Styling:** Vanilla CSS or CSS Modules (Focus on Glassmorphism, Premium Feel)
- **Animations:** Framer Motion or CSS Transitions/Transforms
- **Icons:** Lucide React

## UI/UX Design Vision

- **Theme:** Modern Dark/Light mode with a "Glassmorphism" aesthetic. Use a palette of Deep Indigos, Electric Purples, and Soft Slates.
- **Typography:** Use 'Inter' or 'Outfit' from Google Fonts.
- **Interactive Elements:** Every button and card must have a subtle `scale` transform on hover, smooth `background-color` transitions, and focused states.
- **Micro-animations:** Implement page transitions (fade-in/slide-up) and layout animations when filtering items.

---

## 1. Landing Page (`/`)

Implement 7 distinct sections:

1. **Navbar:** Sticky, glassmorphism effect. 4+ routes (Home, Items, About, Contact).
   - **Auth Logic:** Show Login/Register when logged out. When logged in, show a User Avatar with a dropdown: "User Info", "Add Product", "Manage Products", "Logout".
2. **Hero:** High-impact headline with a gradient text effect. Primary CTA button with a glow effect.
3. **Features:** 3-column grid showing core benefits.
4. **Stats/Banner:** A wide section showing "10k+ Users", "5k+ Blogs", etc.
5. **Testimonials:** Cards with user avatars, names, and quotes.
6. **Recent Items:** Preview of 3 items fetched from the backend API.
7. **Footer:** 4 columns (Brand info, Quick Links, Socials, Copyright). Responsive stacking.

## 2. Items Page (`/items`)

- **Interaction:** Implement a search bar and at least two filters (e.g., Category, Date).
- **Data:** Display 6+ items fetched from the MongoDB backend via the Express API.
- **Grid:** Responsive `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
- **Card UI:** Premium border-radius (1rem), subtle box-shadow, and a hover-up transform. Include Image, Title, 2-line Description, and "View Details".

## 3. Item Details Page (`/items/[id]`)

- **Dynamic Route:** Use `params.id` to fetch specific item data from the backend.
- **Layout:** High-quality hero image, breadcrumbs, and a "Back to Items" button.
- **Details:** Full description, price/date/category, and "Related Items" section.

## 4. About Page (`/about`)

- **Content:** Clean typography-focused layout. Include "Our Mission" and a "Meet the Team" grid.

## 5. Authentication (Firebase)

- **Setup:** Initialize Firebase Auth in the client. Implement Email/Password and Google.
- **Persistence:** Wrap the application in an `AuthProvider` using Context API.
- **Integration:** Pass the Firebase ID Token in the `Authorization` header when making requests to the protected backend routes.

## 6. Backend Architecture (Node.js/Express/MongoDB)

- **API Design:** RESTful endpoints for Blogs/Items (GET all, GET by ID, POST new, DELETE).
- **Mongoose Models:** Define a schema for `Item` (Title, Description, Price, ImageURL, Category, CreatedAt, UserID).
- **Data Seeding:** Implement a `seed.js` script to populate the MongoDB collection with at least 6 initial blog items using Mongoose.
- **Middleware:** Create an `authMiddleware` to verify Firebase ID Tokens on protected routes (`POST`, `DELETE`).
- **CORS:** Configure CORS to allow requests from the Next.js frontend.

## 7. Protected Pages (Frontend)

- **Add Items (`/items/add`):** Form with validation. On success, save to MongoDB and show a success toast.
- **Manage Items (`/items/manage`):** List all products in a clean table/grid. Each item has "View" and "Delete" actions.

---

## 8. Environment Configuration

Create `.env` files in both `client` and `server` directories:

### Client `.env` (`/client/.env.local`)

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_API_URL` (URL of your Express backend)

### Server `.env` (`/server/.env`)

- `PORT` (e.g., 5000)
- `MONGODB_URI` (Your MongoDB connection string)
- `FIREBASE_SERVICE_ACCOUNT_JSON` (Path or content for admin verification)

---

## Technical Requirements & Quality Bar

- **Responsiveness:** Pixel-perfect on Mobile, Tablet, and Desktop.
- **Security:** Sanitize inputs, use environment variables for sensitive data, and verify tokens server-side.
- **Performance:** Efficient MongoDB queries (indexing) and Next.js image optimization.
- **Code Standards:**
  - Write **readable and maintainable** code with meaningful naming conventions.
  - Prioritize **refactoring and reusability** by creating modular components and utility functions.
  - Maintain a **clean repository** by following a logical folder structure and excluding unnecessary files via `.gitignore`.
- **Code Quality:** Functional components, TypeScript everywhere, and clean folder structure.
