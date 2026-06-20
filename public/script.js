const API = "/api/books";

const form = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");

// Load books
async function loadBooks() {
  const res = await fetch(API);
  const books = await res.json();

  bookList.innerHTML = "";

  books.forEach((book) => {
    bookList.innerHTML += `
      <div style="border:1px solid #ccc;padding:10px;margin:10px 0;">
        <h3>${book.title}</h3>
        <p>Author: ${book.author}</p>
        <p>Price: ₹${book.price}</p>
      </div>
    `;
  });
}

// Add Book
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const book = {
    title: document.getElementById("title").value,
    author: document.getElementById("author").value,
    price: document.getElementById("price").value,
  };

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(book),
  });

  form.reset();
  loadBooks();
});

loadBooks();