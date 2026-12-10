document.getElementById('year').textContent=new Date().getFullYear();

const cart = {};
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const itemTotal = document.getElementById('itemTotal');

function renderCart(){
  const entries = Object.entries(cart);
  const count = entries.reduce((sum, entry) => sum + entry[1], 0);
  cartCount.textContent = count;
  itemTotal.textContent = count;
  if(!entries.length){
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add something lovely from our collection.</p>';
    return;
  }
  cartItems.innerHTML = entries.map(([name, qty]) => `
    <div class="cart-line">
      <span class="cart-product">${name}</span>
      <div class="cart-controls">
        <button class="qty-btn" type="button" data-action="minus" data-name="${name}" aria-label="Decrease ${name} quantity">−</button>
        <strong>${qty}</strong>
        <button class="qty-btn" type="button" data-action="plus" data-name="${name}" aria-label="Increase ${name} quantity">+</button>
        <button class="remove-btn" type="button" data-action="remove" data-name="${name}">Remove</button>
      </div>
    </div>`).join('');
}

document.querySelectorAll('.add-btn').forEach(button => {
  button.addEventListener('click', () => {
    const name = button.dataset.product;
    cart[name] = (cart[name] || 0) + 1;
    renderCart();
    button.textContent = 'Added ✓';
    setTimeout(() => button.textContent = 'Add to order', 1000);
  });
});

cartItems.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if(!button) return;
  const name = button.dataset.name;
  const action = button.dataset.action;
  if(action === 'plus') cart[name] = (cart[name] || 0) + 1;
  if(action === 'minus') cart[name] = Math.max(0, (cart[name] || 0) - 1);
  if(action === 'remove' || cart[name] === 0) delete cart[name];
  renderCart();
});

document.getElementById('orderForm').addEventListener('submit', async function(event){
  event.preventDefault();
  const entries = Object.entries(cart);
  const notice = document.getElementById('notice');
  if(!entries.length){
    notice.textContent = 'Please add at least one item to your order.';
    notice.style.display = 'block';
    return;
  }
  const form = new FormData(this);
  const orderLines = entries.map(([name, qty]) => `• ${name} × ${qty}`).join('\n');
  const message = `Hello Little Wraps! I would like to place an order.\n\nORDER DETAILS\n${orderLines}\n\nCUSTOMER DETAILS\nName: ${form.get('name')}\nPhone: ${form.get('contact')}\nDelivery address / location: ${form.get('address')}\nPreferred date: ${form.get('date') || 'To be discussed'}\nOccasion: ${form.get('occasion') || 'Not specified'}\nSpecial instructions: ${form.get('details') || 'None'}\n\nPlease confirm availability, pricing and delivery details. Thank you!`;
  try {
    await navigator.clipboard.writeText(message);
    notice.textContent = 'Your order message is copied. Instagram will open next. Paste the message into the Little Wraps chat and press Send.';
  } catch(error) {
    notice.textContent = 'Please copy the order message below, then open Instagram and send it to Little Wraps.';
    const fallback = document.createElement('textarea');
    fallback.value = message;
    fallback.setAttribute('readonly', '');
    fallback.style.width = '100%';
    fallback.style.minHeight = '180px';
    fallback.style.marginTop = '12px';
    notice.appendChild(fallback);
    fallback.select();
  }
  notice.style.display = 'block';
  window.open('https://www.instagram.com/little.wraps_/', '_blank', 'noopener');
});
renderCart();
