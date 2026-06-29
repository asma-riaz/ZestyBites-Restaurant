# Zesty Bites 🍔

A fully responsive dark-themed restaurant website built with HTML, CSS, vanilla JavaScript, PHP, and MySQL.


## Tech Stack

**Frontend:** HTML5, CSS3, Vanilla JavaScript  
**Backend:** PHP 8 with PDO  
**Database:** MySQL  
**Deployment options:** XAMPP (local), Render, Railway, Hostinger

---

## Project Structure

```
zestybites/
├── index.html          Main restaurant page
├── contact.html        Reservation form
├── login.html          Sign-in page
├── dashboard.html      Admin dashboard (protected)
├── style.css           Shared stylesheet
├── script.js           Form logic and localStorage
├── auth.example.js     Credential template 
├── auth.js             Real credentials 
├── api.php             PHP REST endpoint
├── database.sql        MySQL schema 
├── .gitignore          Excludes auth.js and other private files
└── README.md           This file
```

---

## Features

**Menu**
- 30 items across 5 categories: Burgers, Fast Food, Snacks, Pasta, Drinks
- Filterable by category with animated cards
- New and Bestseller badges

**Reservation Form**
- Client-side validation with inline error messages
- Dietary preferences, party size, occasion selector
- Toast notification on successful submission

**Authentication**
- Role-based login: Admin and User tabs
- Session stored in `sessionStorage` 
- Navbar dynamically shows user chip with avatar, name, and logout
- Dashboard protected by route guard, redirects to login if not admin

**Admin Dashboard**
- Live stats: total reservations, today's count, avg party size, top occasion
- Searchable and filterable table
- Sortable columns (name, email, submitted date)
- Detail modal for each reservation
- Per-row delete and clear all

---

## Author

**Asma Riaz**    
GitHub: [asma-riaz](https://github.com/asma-riaz)

---

