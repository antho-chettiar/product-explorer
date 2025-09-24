# Product Explorer (used ChatGpt - AI for doubts and assistance)
A full-stack product explorer application built with **React (Next.js)** for the frontend and **NestJS** for the backend. Users can browse categories, view product details, search products, and manage a cart.

## Tech Stack
- **Frontend:** React, Next.js, TypeScript, Tailwind CSS
- **Backend:** NestJS, TypeScript
- **Database:** In-memory (can be replaced with MongoDB)
- **Tools:** Git, Node.js

## Features
- View all categories and products
- Dynamic product pages
- Search functionality with live results
- Add, view, and remove items from cart
- Responsive UI using Tailwind CSS

## Project Structure
frontend/ # React + Next.js frontend
backend/ # NestJS backend

### Prerequisites
- Node.js >= 18
- npm or yarn

### Backend
commands to run the backend :
cd backend
npm install
npm run start:dev
Backend runs on http://localhost:4000

### Frontend
commands to run the frontend :
cd frontend
npm install
npm run dev
Frontend runs on http://localhost:3000

**Testing**
Visit http://localhost:3000 in your browser
Navigate categories, click on products, search, and try the cart

**Notes**
The backend uses dummy in-memory data. To persist data, integrate MongoDB.
Cart functionality is user-based using a userId.
Product search is live via backend API.
