# React Library Management System 📚

**React Library Management System** is a simple, responsive library management web application built with React and Vite. It provides admin and user interfaces for managing books, borrowers, and library operations in a modern single-page app.

---

# Notes

- Admin Login:-
- Email - admin@gmail.com
- Password - admin123
- When use Userside or Adminside & any factionality run or changes then after sometime refresh the page & updated changes show.

---

## 🚀 Features

- Admin dashboard to add, view, and manage books
- User pages for browsing books, viewing borrowed books, and managing profile
- Authentication views for admin and users
- Responsive layout and modular component structure
- Uses local JSON (`db.json`) as a mock backend (can be used with json-server)

---

## 🧰 Tech Stack

- React (JSX)
- Vite (dev server & build)
- CSS / SCSS + Bootstrap for styling
- json-server (optional) for local API (db served from `db.json`)

---

## Getting Started — Local Development

1. Clone the repository

```bash
git clone <repo-url>
cd react-library-management-system-pr-main
```

2. Install dependencies

```bash
npm install
# or
pnpm install
yarn install
```

3. Run the dev server

```bash
npm run dev
```

This launches the Vite dev server (usually at http://localhost:5173). The project uses the `src/` directory for React components.

---

## Optional: Start a local JSON API

The repository includes a `db.json` file you can use with `json-server` to simulate an API.

1. Install json-server (if not installed):

```bash
npm install -g json-server
```

2. Start the mock API

```bash
json-server --watch db.json --port 3001
```

Update the front-end API base URL (if needed) to point to `http://localhost:3001`.

---

## Project Structure

Key folders/files:

- `src/` — React source files
  - `admin/` — admin header & pages (AddBook, ViewBooks, Dashboard, AdminLogin)
  - `userside/` — user pages and auth components (Login, Signup, Home, MyBooks, MyProfile)
- `public/` — static assets (css, js, images)
- `db.json` — sample data for use with `json-server`
- `vite.config.js` — Vite config

---

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Create production build
- `npm run preview` — Preview production build locally

---

## Contributing

Contributions welcome. Please open an issue to discuss changes or submit a PR with a clear description of your changes.

---

## License

MIT License — see the `LICENSE` file if provided.

---

## Contact

If you have questions or need help, open an issue or contact the repo owner.



> Good luck, and happy coding! ✨
