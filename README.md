# Currency Converter

A simple, responsive currency converter built with React and Vite. Pick a source and target currency, enter an amount (or use a quick-select preset), and see the converted value along with the live exchange rate in both directions.
<img width="767" height="685" alt="Screenshot 2026-12-22 011312" src="https://github.com/user-attachments/assets/4d7b1772-29c9-4fc1-9488-879c8d11f5d8" />

## Tech Stack

- [React](https://react.dev/) for the UI
- [Vite](https://vitejs.dev/) for development and bundling
- Plain CSS (`src/index.css`) for styling
- An exchange rate API accessed through a custom hook
- For Graphify info visit : https://github.com/Graphify-Labs/graphify

## Project Structure

```
CurrencyConverter_rec/
├── dist/                 # Production build output (generated)
├── graphify-out/         # Generated code knowledge graph and reports
├── node_modules/         # Installed dependencies (generated)
├── src/
│   ├── api/              # Exchange rate API requests
│   ├── components/       # Reusable UI components (amount input, currency selectors, result card)
│   ├── constants/        # Currency lists and other static values
│   ├── hooks/            # Custom hooks, including the exchange rate hook
│   ├── utils/            # Helper and formatting functions
│   ├── App.jsx           # Root component and converter logic
│   ├── index.css         # Global styles
│   └── main.jsx          # React entry point
├── .env                  # Environment variables (API key, not committed)
├── .gitignore
├── index.html            # HTML template with the root mount element
├── package.json
├── package-lock.json
└── vite.config.js        # Vite configuration
```
<img width="1641" height="847" alt="Screenshot 2026-12-22 011715" src="https://github.com/user-attachments/assets/58f7ba55-8320-4e6e-b56a-bae11f18f633" />


