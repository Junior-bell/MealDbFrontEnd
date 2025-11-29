# 🍽️ TheMealDB Explorer – Frontend (React + Vite + Tailwind)

This is the **frontend** for my TheMealDB Explorer project.
The whole goal of this UI was simple:

👉 *Make the recipe browsing experience clean, fast, and easy to use.*

The backend (Spring Boot + Redis) handles all the heavy lifting.
This frontend focuses on clear navigation, responsive UI, and smooth interaction.

---

# 🎨 Tech Stack

Here’s everything the frontend is built on:

* **React** (Vite)
* **Tailwind CSS**
* **React Router DOM**
* **Axios**
* **Modern component structure**
* **Clean, minimal, functional UI**

Everything is kept simple & readable.

---

# 🗂️ Project Structure

```
src/
 ├── api.js               # Axios instance connected to backend
 ├── App.jsx              # Routes + Layout
 ├── main.jsx             # App entry
 ├── components/
 │      └── Navbar.jsx    # Sticky top navigation
 └── pages/
        ├── Home.jsx
        ├── Search.jsx
        ├── Categories.jsx
        ├── CategoryMeals.jsx
        ├── MealDetails.jsx
        └── RandomMeal.jsx
```

Each page directly talks to the backend using Axios and renders results.

---

# 🚀 Features (Frontend)

### ✔ Search Page

Type a dish → get list of meals instantly.

### ✔ Categories Page

Browse meals by category (Chicken, Seafood, Dessert, etc.)

### ✔ Category Meals

Click a category → see all meals inside it.

### ✔ Meal Details

Photo, instructions, YouTube tutorial — all in one page.

### ✔ Random Meal

"I'm feeling hungry" button gives a random dish.

### ✔ Sticky Navigation

Navbar stays at the top and doesn’t reload when switching pages.

### ✔ Error Handling

Wrong search? Invalid dish?
Frontend cleanly shows an error message (coming from backend).

---

# 🌐 How Frontend Communicates With Backend

Frontend never talks directly to TheMealDB API —
it always talks to **my backend**.

Example:

```
GET http://localhost:8080/api/meals?search=chicken
```

If backend returns:

```
success: true → show data
success: false → show error message
```

This keeps UI clean and predictable.

---

# 🔌 api.js (Backend Connection)

All requests use a single Axios instance:

```js
export const api = axios.create({
  baseURL: "http://localhost:8080/api",
});
```

Easy to maintain. Easy to update.

---

# 🧱 Pages Overview (Simple Explanation)

### 🏠 Home.jsx

Simple navigation to all features.

### 🔍 Search.jsx

Input → Axios request → Render cards.

### 📂 Categories.jsx

GET `/categories` → show category list.

### 🍱 CategoryMeals.jsx

GET meals inside a category → clickable cards.

### 📘 MealDetails.jsx

GET full recipe → show instructions + YouTube embed.

### 🎲 RandomMeal.jsx

GET `/meals/random` → display a random meal.

### 🧭 Navbar.jsx

Sticky, clean, responsive navigation.

---

# 📦 How to Run Frontend

Install dependencies:

```
npm install
```

Start development server:

```
npm run dev
```

Open:

👉 **[http://localhost:5173/](http://localhost:5173/)**

Make sure backend is also running:

```
http://localhost:8080
```

---

# 🎯 Why This Frontend Is Good for Submissions

* Clean project structure
* Very easy to understand
* Professional looking UI
* Looks modern (Tailwind + minimal design)
* Handles errors gracefully
* Uses React Router for proper navigation
* Fully connected to backend

This frontend combined with the backend shows full-stack ability clearly.

---

# 💬 Final Note

The aim was not to make a flashy UI;
the aim was to make something you can **explain confidently** in any interview:

➡ Clean
➡ Logical
➡ Fast
➡ Well-structured
➡ Modern

If you want, I can add:

* Screenshot section
* Live demo GIF
* Deployment guide
* Instructions for building production version
