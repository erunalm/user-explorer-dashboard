# User Explorer Dashboard

A React + TypeScript application built with Vite that displays users, their posts, albums, and related data fetched from a mock REST API (JSONPlaceholder).  
The project demonstrates routing, state management, and data handling in a structured frontend application.

---

## 🚀 Features

- Users list fetched from API
- User detail navigation
- User-related posts and comments
- User albums with photo listings
- Nested data structure handling (users → posts → comments, users → albums → photos)
- Client-side routing between pages
- Error handling with dedicated error page
- Responsive UI design

---

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- React Router
- Zustand (state management)
- Bootstrap (UI styling)
- JSONPlaceholder (mock REST API)

---

## 🌐 Data Source

All data is fetched from [JSONPlaceholder](https://jsonplaceholder.typicode.com/) mock REST API.  
Only photo data is partially unavailable and handled separately.

---

## 📂 Project Structure

- Users page as main entry point
- Nested routing for user details
- Albums and posts rendered per user
- Comments displayed under posts
- Modular component structure

---

## 📱 Responsive Design

The application is fully responsive and works across different screen sizes.

---

## ⚠️ Error Handling

- Dedicated error page for routing/API failures
- Graceful fallback for failed requests

---

## 📦 Installation

```bash
npm install
npm run dev