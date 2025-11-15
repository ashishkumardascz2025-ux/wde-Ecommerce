// --- Simple Local User Storage ---
let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = localStorage.getItem("currentUser");

// --- Product Data ---
// --- Product Data ---
const products = [
  {
    name: "Smartphone X",
    price: 24999,
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
  },
  {
    name: "Laptop Pro",
    price: 52999,
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  },
  {
    name: "Wireless Headphones",
    price: 2999,
    img: "https://m.media-amazon.com/images/I/91BXVsQpuZL._AC_SL1500_.jpg",
  },

  {
    name: "Mechanical Keyboard",
    price: 3999,
    img: "https://images-cdn.ubuy.co.in/63400c68afe02d2b0c7aeb85-mechanical-gaming-keyboard-87-keys-small.jpg",
  },

  {
    name: "Bluetooth Speaker",
    price: 1999,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkzm330_QXVLpQJnT6jKW3ixSYYI9Vka9t6Q&s",
  },
  {
    name: "Smartwatch S4",
    price: 5999,
    img: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
  },
  {
    name: "Refrigerator 260L",
    price: 23999,
    img: "data:image/webp;base64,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",
  },
  {
    name: "USB-C Earphones",
    price: 1299,
    img: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846",
  },
];

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// --- Render Products ---
function loadProducts() {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  products.forEach((p, index) => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.img}" alt="">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToWishlist(${index})">Add to Wishlist</button>
      </div>
    `;
  });
}

// --- Wishlist Rendering ---
function loadWishlist() {
  const container = document.getElementById("wishlistList");
  container.innerHTML = "";

  wishlist.forEach((p, index) => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.img}" />
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="removeWishlist(${index})">Remove</button>
      </div>
    `;
  });
}

// --- Add to Wishlist ---
function addToWishlist(i) {
  wishlist.push(products[i]);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  loadWishlist();
  alert("Added to wishlist!");
}

function removeWishlist(i) {
  wishlist.splice(i, 1);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  loadWishlist();
}

// --- Register ---
function registerUser() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pass = document.getElementById("regPassword").value.trim();
  const msg = document.getElementById("regMsg");

  if (!name || !email || !pass) {
    msg.textContent = "All fields required.";
    return;
  }

  users.push({ name, email, pass });
  localStorage.setItem("users", JSON.stringify(users));

  msg.style.color = "green";
  msg.textContent = "Registration successful!";
}

// --- Login ---
function loginUser() {
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value.trim();
  const msg = document.getElementById("loginMsg");

  const user = users.find((u) => u.email === email && u.pass === pass);

  if (!user) {
    msg.textContent = "Invalid email or password";
  } else {
    msg.style.color = "green";
    msg.textContent = "Login successful!";
    localStorage.setItem("currentUser", user.email);
  }
}

// --- Tabs switching ---
document.getElementById("loginTab").onclick = () => {
  document.getElementById("loginForm").classList.add("active");
  document.getElementById("registerForm").classList.remove("active");
  document.getElementById("loginTab").classList.add("active");
  document.getElementById("registerTab").classList.remove("active");
};

document.getElementById("registerTab").onclick = () => {
  document.getElementById("loginForm").classList.remove("active");
  document.getElementById("registerForm").classList.add("active");
  document.getElementById("loginTab").classList.remove("active");
  document.getElementById("registerTab").classList.add("active");
};

// Initial Loads
loadProducts();
loadWishlist();
