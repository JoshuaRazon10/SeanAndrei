
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price, image) {

  const item = { name, price, image };
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart!`);
}

function updateCartCount() {
  const count = cart.length;
  document.querySelectorAll("#cart-count").forEach(el => (el.textContent = count));
}

function displayCart() {
  const container = document.getElementById("cart-items");
  if (!container) return;
  container.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("cart-total").textContent = "";
    return;
  }

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <h4>${item.name}</h4>
        <p>₱${item.price.toLocaleString()}</p>
        <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
    container.appendChild(div);
    total += item.price;
  });

  document.getElementById("cart-total").textContent = `Total: ₱${total.toLocaleString()}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}


updateCartCount();
displayCart();
