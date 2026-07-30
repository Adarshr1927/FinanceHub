# FinanceHub - Personal Loan & Finance Website

A full-stack MERN (MongoDB, Express, React, Node.js) website for a personal loan
and finance company, built with plain CSS, React Router DOM, Axios and Mongoose.

## Tech Stack
- MongoDB + Mongoose
- Express.js
- React.js (Vite) + React Router DOM
- Node.js
- Axios
- Plain CSS + Material UI components (icons, sliders, accordions)
- bcrypt for password hashing

No JWT, Redux, Context API, Tailwind, TypeScript, Next.js, Firebase, Socket.io or GraphQL are used.

## Folder Structure
```
FinanceHub/
├── client/          React frontend (Vite)
│   └── src/
│       ├── assets/
│       ├── components/   Reusable UI components
│       ├── pages/         All 10 pages
│       ├── css/           Plain CSS files
│       └── services/      Axios instance
└── server/          Express backend (MVC)
    ├── config/       Database connection
    ├── controllers/  Business logic
    ├── middleware/   Error handler
    ├── models/       Mongoose schemas
    ├── routes/       Express routes
    └── utils/        Helper functions
```

## Setup Instructions

### 1. Backend Setup
```
cd server
npm install
cp .env.example .env
# edit .env and set your MongoDB connection string
npm run dev
```
The API will run on http://localhost:5000

### 2. Seed Dummy Data (optional but recommended)
```
cd server
node seed.js
```
This fills your database with sample blogs, testimonials, FAQs and loan applications
(including two sample application numbers you can use on the Loan Tracker page:
`FH20261001` and `FH20261002`).

### 3. Frontend Setup
```
cd client
npm install
npm run dev
```
The website will run on http://localhost:3000

## Pages Included
1. Home
2. Personal Loan
3. EMI Calculator
4. Credit Score
5. Loan Tracker
6. Blog (list + single blog view)
7. About
8. Contact
9. Apply Loan (application form)
10. 404 Not Found

## Notes
- The Credit Score checker on the Credit Score page is a DUMMY tool for demonstration -
  it does not connect to any real credit bureau.
- Authentication is implemented with bcrypt password hashing, but does not use JWT/sessions
  as per project requirements - it's a simple register/login flow for demonstration.
