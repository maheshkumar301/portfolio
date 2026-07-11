# Personal Portfolio - Maheshkumar S

A modern, highly interactive personal portfolio website built with React, Vite, and Tailwind CSS. It features full localization (English and Tamil), dynamic theme switching (Dark/Light/Matrix/Minimal), and smooth framer-motion animations.

## Technologies Used
- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS + Vanilla CSS (for custom themes)
- **Animations:** Framer Motion
- **Icons:** React Icons (Feather)
- **Routing:** React Router v6 (HashRouter)
- **Localization:** i18next

## Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Install Dependencies
Open your terminal in the project directory and run:
```bash
npm install
```
*(If you encounter peer dependency errors due to ESLint, you can run `npm install --legacy-peer-deps`)*

### 2. Run the Development Server
To start the local development server, run:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## Deployment to GitHub Pages

This project is configured to automatically deploy to GitHub pages using the `gh-pages` package.

### 1. Ensure `gh-pages` is installed
If you haven't already installed the deployment package, install it by running:
```bash
npm install gh-pages --save-dev --legacy-peer-deps
```

### 2. Deploy the App
To build the production assets and push them to your GitHub Pages branch, simply run:
```bash
npm run deploy
```

### 3. GitHub Settings
1. Go to your repository on GitHub.
2. Navigate to **Settings > Pages**.
3. Under **Build and deployment**, ensure the **Source** is set to **Deploy from a branch**.
4. Set the branch to `gh-pages` and folder to `/ (root)`.
5. Click **Save**. 

Your site will be live at `https://<your-username>.github.io/portfolio/` within a few minutes!
