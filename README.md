# Weather App

A simple React weather app using Vite and the Weatherstack API.

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Add your API key**

   - Get a free API key from [Weatherstack](https://weatherstack.com/).
   - In the project root, create a file named `.env`.
   - Add this line (replace with your real key):

   ```
   VITE_WEATHERSTACK_KEY=your_api_key_here
   ```

   Vite only exposes variables that start with `VITE_`, so the key must use that prefix.

## Run the project

Start the dev server:

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`) in your browser.

## Build for production

```bash
npm run build
```

Output will be in the `dist` folder.

## Project structure

- `src/App.jsx` – main app and weather logic
- `src/App.css` – styles
- `src/main.jsx` – React entry point
