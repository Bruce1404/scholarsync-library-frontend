const API_BASE = 'https://scholarsync-backend-full-1.onrender.com';
let currentUser = null;

// Login
async function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ email, password })
    });
    
    const data = await res.json();
    
    if (res.ok) {
        currentUser = data.user;
        showApp();
        loadBooks();
    } else {
        alert(data.message);
    }
    
    // Clear fields
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
}

// Register
async function register() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const role = document.getElementById('registerRole').value;
    
    const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ name, email, password, role })
    });
    
    const data = await res.json();
    alert(data.message);
    
    // Clear fields
    document.getElementById('registerName').value = '';
    document.getElementById('registerEmail').value = '';
    document.getElementById('registerPassword').value = '';
}

// Show main app
function showApp() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('appScreen').style.display = 'block';
    document.getElementById('userName').textContent = currentUser.name;
    
    if (currentUser.role === 'admin') {
        document.getElementById('adminPanel').style.display = 'block';
        document.getElementById('borrowedSection').style.display = 'none';
    } else {
        document.getElementById('adminPanel').style.display = 'none';
        document.getElementById('borrowedSection').style.display = 'block';
        loadBorrowed();
    }
}

// Logout
function logout() {
    currentUser = null;
    document.getElementById('appScreen').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'block';
}

// Load books
async function loadBooks() {
    const res = await fetch(`${API_BASE}/api/books`);
    const books = await res.json();
    displayBooks(books);
}

// Display books
function displayBooks(books) {
    const container = document.getElementById('booksList');
    container.innerHTML = '';
    
    books.forEach(book => {
        const div = document.createElement('div');
        div.className = 'book-card';
        div.innerHTML = `
            <h4>${book.title}</h4>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>ISBN:</strong> ${book.isbn}</p>
            <p><strong>Category:</strong> ${book.category || '-'}</p>
            <div class="status ${book.available ? 'available' : 'borrowed'}">
                ${book.available ? 'Available' : 'Borrowed'}
            </div>
            <div class="book-actions">
                ${currentUser.role === 'admin' ? `
                    <button class="edit-btn" onclick="openEdit(${book.id}, '${book.title.replace(/'/g, "\\'")}', '${book.author.replace(/'/g, "\\'")}', '${book.isbn}', '${book.category || ''}', ${book.available})">Edit</button>
                    <button class="delete-btn" onclick="deleteBook(${book.id})">Delete</button>
                ` : ''}
                ${currentUser.role === 'student' && book.available ? `
                    <button class="borrow-btn" onclick="borrowBook(${book.id})">Borrow</button>
                ` : ''}
            </div>
        `;
        container.appendChild(div);
    });
}

// Add book (admin only)
async function addBook() {
    const title = document.getElementById('bookTitle').value;
    const author = document.getElementById('bookAuthor').value;
    const isbn = document.getElementById('bookISBN').value;
    const category = document.getElementById('bookCategory').value;
    
    const res = await fetch(`${API_BASE}/api/books`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ title, author, isbn, category })
    });
    
    const data = await res.json();
    alert(data.message);
    
    // Clear fields
    document.getElementById('bookTitle').value = '';
    document.getElementById('bookAuthor').value = '';
    document.getElementById('bookISBN').value = '';
    document.getElementById('bookCategory').value = '';
    
    loadBooks();
}

// Open edit modal
function openEdit(id, title, author, isbn, category, available) {
    document.getElementById('editId').value = id;
    document.getElementById('editTitle').value = title;
    document.getElementById('editAuthor').value = author;
    document.getElementById('editISBN').value = isbn;
    document.getElementById('editCategory').value = category;
    document.getElementById('editAvailable').value = available;
    document.getElementById('editModal').style.display = 'flex';
}

// Close edit modal
function closeEdit() {
    document.getElementById('editModal').style.display = 'none';
}

// Update book
async function updateBook() {
    const id = document.getElementById('editId').value;
    const title = document.getElementById('editTitle').value;
    const author = document.getElementById('editAuthor').value;
    const isbn = document.getElementById('editISBN').value;
    const category = document.getElementById('editCategory').value;
    const available = document.getElementById('editAvailable').value;
    
    const res = await fetch(`${API_BASE}/api/books/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ title, author, isbn, category, available })
    });
    
    const data = await res.json();
    alert(data.message);
    closeEdit();
    loadBooks();
}

// Delete book
async function deleteBook(id) {
    if (!confirm('Delete this book?')) return;
    
    await fetch(`${API_BASE}/api/books/${id}`, { method: 'DELETE' });
    loadBooks();
}

// Borrow book
async function borrowBook(bookId) {
    const res = await fetch(`${API_BASE}/api/borrow/borrow`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ book_id: bookId, user_id: currentUser.id })
    });
    
    const data = await res.json();
    alert(data.message + ' Due in 14 days.');
    loadBooks();
    loadBorrowed();
}

// Load borrowed books
async function loadBorrowed() {
    const res = await fetch(`${API_BASE}/api/borrow/user/${currentUser.id}`);
    const books = await res.json();
    
    const container = document.getElementById('borrowedList');
    container.innerHTML = '';
    
    books.forEach(book => {
        const div = document.createElement('div');
        div.className = 'book-card';
        
        // Calculate due date (14 days from borrowed date)
        const dueDate = new Date(book.borrowed_date);
        dueDate.setDate(dueDate.getDate() + 14);
        
        div.innerHTML = `
            <h4>${book.title}</h4>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Due Date:</strong> ${dueDate.toLocaleDateString()}</p>
            <button class="return-btn" onclick="returnBook(${book.record_id})">Return Book</button>
        `;
        container.appendChild(div);
    });
}

// Return book
async function returnBook(recordId) {
    const res = await fetch(`${API_BASE}/api/borrow/return`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ record_id: recordId })
    });
    
    const data = await res.json();
    alert(data.message);
    loadBooks();
    loadBorrowed();
}

// Search books
async function searchBooks() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const res = await fetch(`${API_BASE}/api/books`);
    const books = await res.json();
    
    const filtered = books.filter(book => 
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        (book.category && book.category.toLowerCase().includes(term))
    );
    
    displayBooks(filtered);
    
    // Clear search
    document.getElementById('searchInput').value = '';
}

// Enter key for login
document.getElementById('loginPassword').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') login();
});