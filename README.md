# Zesty Bites 🍔

A fully responsive dark-themed restaurant website built with HTML, CSS, vanilla JavaScript, PHP, and MySQL.

---

## Pages

| File | Description |
|---|---|
| `index.html` | Homepage with hero, about, filterable menu, pricing table |
| `contact.html` | Reservation form with client-side validation |
| `login.html` | Sign-in page with User and Admin tabs |
| `dashboard.html` | Admin-only reservations dashboard (protected route) |

---

## Tech Stack

**Frontend:** HTML5, CSS3 (custom, no frameworks), Vanilla JavaScript  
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
├── auth.example.js     Credential template (safe to push)
├── auth.js             Real credentials (NEVER push — in .gitignore)
├── api.php             PHP REST endpoint
├── database.sql        MySQL schema + demo data
├── .gitignore          Excludes auth.js and other private files
└── README.md           This file
```

---

## Getting Started (Local with XAMPP)

**1. Clone the repo**
```bash
git clone https://github.com/YOUR_USERNAME/zesty-bites.git
cd zesty-bites
```

**2. Set up auth.js**
```bash
cp auth.example.js auth.js
```
Open `auth.js` and replace the placeholder credentials with your own.

**3. Move to XAMPP**

Copy the entire folder into:
```
C:\xampp\htdocs\zestybites\
```

**4. Start XAMPP**

Open XAMPP Control Panel and start **Apache** and **MySQL**.

**5. Set up the database**

Go to `http://localhost/phpmyadmin`, click **New**, create a database named `zestybites`, click the **SQL** tab, paste the contents of `database.sql`, and click **Go**.

**6. Enable PHP backend (optional)**

Open `script.js` and change:
```js
var USE_BACKEND = false;
```
to:
```js
var USE_BACKEND = true;
```

**7. Open the site**
```
http://localhost/zestybites/index.html
```

---

## Demo Credentials

> These are only in your local `auth.js` which is not pushed to GitHub.

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `zesty2026` |
| User | `sara` | `sara123` |

Admin login gives access to the full reservations dashboard.

---

## Pushing to GitHub

`auth.js` is listed in `.gitignore` so it will never be pushed.

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/zesty-bites.git
git push -u origin main
```

Verify `auth.js` is excluded:
```bash
git status
# auth.js should NOT appear in the list
```

When someone clones your repo they run:
```bash
cp auth.example.js auth.js
# then fill in their own credentials
```

---

## Deploying to Production

For a live PHP+MySQL deployment (Hostinger, cPanel, etc.):

1. Upload all files via FTP or cPanel File Manager
2. Create the MySQL database using `database.sql` in phpMyAdmin
3. Update `DB_USER` and `DB_PASS` in `api.php`
4. Set `USE_BACKEND = true` in `script.js`
5. Set up `auth.js` manually on the server (do not upload via Git)

For a frontend-only deployment (GitHub Pages, Netlify, Vercel):

The site works fully without the PHP backend. Reservations are stored in the browser's `localStorage`. Set `USE_BACKEND = false` in `script.js` (already the default).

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
- Session stored in `sessionStorage` (expires on tab close)
- Navbar dynamically shows user chip with avatar, name, and logout
- Dashboard protected by route guard, redirects to login if not admin

**Admin Dashboard**
- Live stats: total reservations, today's count, avg party size, top occasion
- Searchable and filterable table
- Sortable columns (name, email, submitted date)
- Detail modal for each reservation
- Per-row delete and clear all

---

## Database Schema

```sql
CREATE TABLE reservations (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(120) NOT NULL,
    age         VARCHAR(10),
    email       VARCHAR(180) NOT NULL,
    phone       VARCHAR(30),
    gender      ENUM('Male','Female') NOT NULL,
    guests      VARCHAR(50),
    occasion    VARCHAR(80),
    prefs       VARCHAR(255),
    msg         TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## Author

**Asma Riaz**    
GitHub: [asma-riaz](https://github.com/asma-riaz)

---

