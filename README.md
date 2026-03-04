# Gatadvadi Village Portal

Simple village website for **Gatadvadi Grampanchayat** to accept:

- Gharpatti payments
- Panipatti payments
- Complaints (complaint box)

Built with **Node.js (Express)** and a single-page HTML/CSS/JS frontend.

---

## 1. Prerequisites

- Node.js (v16 or newer recommended)

You can check your version:

```bash
node -v
```

---

## 2. Install dependencies

From the project folder:

```bash
npm install
```

This installs Express.

---

## 3. Run the server

```bash
npm start
```

Then open in your browser:

```text
http://localhost:3000
```

---

## 4. Features

- **Gharpatti payment form**
  - Name, mobile, house number
  - Year and amount
  - Payment mode, transaction ID, remarks
- **Panipatti payment form**
  - Same fields as gharpatti, but stored separately
- **Complaint box**
  - Optional name and mobile
  - Subject, category, details (required)

All submissions are stored as simple JSON files in the `data` folder:

- `gharpatti-payments.json`
- `panipatti-payments.json`
- `complaints.json`

---

## 5. Changing village details

Edit the main title and text in:

- `public/index.html`

You can adjust colors and layout from:

- `public/styles.css`

