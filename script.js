const books = [
  { id: 1, title: "python", author: "firas", price: 130, img: "https://runestone.academy/ns/books/published/mobilecsp/_images/python-logo.png" },
  { id: 2, title: "Introduction to programming", author: "Mr.Mohd Saqib", price: 125, img: "https://i.ytimg.com/vi/CK4iDyUu3Qk/maxresdefault.jpg" },
  { id: 3, title: "Web Development", author: "mohammed", price: 100, img: "https://ulinqs.com/wp-content/uploads/2024/04/Web-Development0.jpg" }
];

const cart = [];

function displayBooks() {
  const bookList = document.getElementById("bookList");
  books.forEach(book => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${book.img}" class="card-img-top" style="height: 300px; object-fit: cover;">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${book.title}</h5>
          <p class="card-text">Author: ${book.author}</p>
          <p class="text-success fw-bold">$${book.price}</p>
          <button class="btn btn-primary mt-auto" onclick="addToCart(${book.id})">Add to Cart</button>
        </div>
      </div>
    `;
    bookList.appendChild(col);
  });
}

function addToCart(id) {
  const book = books.find(b => b.id === id);
  cart.push(book);
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById("cart");
  cartList.innerHTML = "";
  cart.forEach((book, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      ${book.title}
      <div>
        <span class="badge bg-primary">$${book.price}</span>
        <button class="btn btn-sm btn-danger ms-2" onclick="removeFromCart(${index})"><i class="bi bi-trash"></i></button>
      </div>
    `;
    cartList.appendChild(li);
  });
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

displayBooks();
