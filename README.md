# ScholarSync Library System

A simple digital library system I built for my university project. Students can search and borrow books, while admins manage the catalogue.

## What It Does

This is a library management website where:
- Students can register, login, and borrow books
- Admins can add, edit, and remove books from the system
- Everyone can search for books by title or author
- The system tracks when books are due back (14 days after borrowing)

## How to Use It

**Live Site:** https://Bruce1404.github.io/scholarsync-library-frontend

### Test Accounts:
- **Admin login:** admin@library.com / admin123
- **Student login:** student@test.com / student123

Or just register your own account!

## Features I Implemented

### For Students:
- Register and login
- Browse all books in the library
- Search by title or author
- Borrow available books
- See your borrowed books and due dates
- Return books

### For Admins:
- Everything students can do, plus:
- Add new books to the catalogue
- Edit book information
- Delete books
- See which books are available or borrowed

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js with Express
- **Database:** PostgreSQL
- **Hosting:** GitHub Pages (frontend), Render (backend)

## Backend Repository

The backend API code is in a separate repo:
https://github.com/Bruce1404/scholarsync-backend-full

**API URL:** https://scholarsync-backend-full-1.onrender.com

## Project Structure

The frontend has these main files:
- `index.html` - The main page with login and the library interface
- `style.css` - All the styling and colors
- `script.js` - JavaScript that connects to the backend API
- `library-bg.jpg` & `library-logo.jpg` - Images for the design

## Running Locally

If you want to run this on your computer:

1. Download all the files
2. Make sure the backend is running (see backend repo)
3. Open `index.html` in your browser
4. Update the API_BASE URL in script.js if needed

## How It Works

When you use the website:
1. You login or register (data saved in PostgreSQL database)
2. The frontend sends requests to the backend API
3. Backend checks the database and sends back the data
4. Frontend displays the books and lets you interact with them


## Development Notes

 The requirements were:
- User authentication (register/login) ✓
- Admin can manage books (CRUD operations) ✓
- Search and filter books ✓
- Borrow and return system with due dates ✓
- Deploy backend and frontend ✓

## Credits

Project for University Digital Library System assignment
December 2025
