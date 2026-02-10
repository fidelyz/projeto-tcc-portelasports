function renderProducts(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  products.forEach(p => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${p.images[0]}">
        <h3>${p.name}</h3>
        <p>R$ ${p.price.toFixed(2)}</p>
        <a href="produto.html?id=${p.id}">
          <button>Ver Produto</button>
        </a>
      </div>
    `;
  });
}

renderProducts("homeProducts");
renderProducts("allProducts");