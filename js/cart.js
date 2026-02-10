function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((t, i) => t + i.quantidade, 0);
  const span = document.getElementById("cartCount");
  if (span) span.innerText = count;
}

function addToCart(id, nome, preco) {
  const cart = getCart();
  const item = cart.find(p => p.id === id);

  if (item) item.quantidade++;
  else cart.push({ id, nome, preco, quantidade: 1 });

  saveCart(cart);
}

function renderCart() {
  const items = document.getElementById("cartItems");
  const totalSpan = document.getElementById("totalPrice");
  if (!items) return;

  const cart = getCart();
  let total = 0;
  items.innerHTML = "";

  cart.forEach(item => {
    total += item.preco * item.quantidade;
    items.innerHTML += `
      <li>${item.nome} - R$ ${item.preco} (x${item.quantidade})</li>
    `;
  });

  totalSpan.innerText = total.toFixed(2);
}

function finishPurchase() {
  alert("Compra realizada com sucesso!");
  localStorage.removeItem("cart");
  window.location.href = "index.html";
}

updateCartCount();