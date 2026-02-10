const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

const product = products.find(p => p.id === id);
const container = document.getElementById("product");

container.innerHTML = `
  <h1>${product.name}</h1>
  <div class="gallery">
    ${product.images.map(img => `<img src="${img}">`).join("")}
  </div>
  <p>${product.description}</p>
  <strong>R$ ${product.price}</strong>
  <button onclick="addToCart(${product.id})">Adicionar ao carrinho</button>
`;