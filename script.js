const products = [
  { id: 1, name: "Vestido Elegante", price: 499, img: "https://picsum.photos/200?1" },
  { id: 2, name: "Bolso Chic", price: 299, img: "https://picsum.photos/200?2" },
  { id: 3, name: "Zapatos Modernos", price: 799, img: "https://picsum.photos/200?3" },
];

let cart = [];

function renderProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  products.forEach(p => {
    grid.innerHTML += `
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart(${p.id})">Agregar</button>
      </div>
    `;
  });
}

function addToCart(id) {
  cart.push(id);
  document.getElementById("cart-count").textContent = cart.length;
}

renderProducts();
