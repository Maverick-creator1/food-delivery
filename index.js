const foods = [
  { id: 1, name: "Jollof Rice + Chicken", price: 3500, desc: "Spicy jollof with grilled chicken" },
  { id: 2, name: "Fried Rice + Turkey", price: 4000, desc: "Fried rice with turkey and salad" },
  { id: 3, name: "Shawarma", price: 3000, desc: "Chicken shawarma with sauce" },
  { id: 4, name: "Burger + Fries", price: 4500, desc: "Beef burger with crispy fries" },
  { id: 5, name: "Pepper Soup", price: 2500, desc: "Hot catfish pepper soup" },
  { id: 6, name: "Pizza", price: 6000, desc: "Chicken pizza, medium size" },
  { id: 7, name: "Poundedyam + Egusi + Catfish + Ponmo ", price: 6500, desc: "Poundedyam and Egusi with Catfish and Ponmo"},
];

let cart = [];
let payMethod = 'card';

function showMenu() {
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";
  foods.forEach(f => {
    menuDiv.innerHTML += `
      <div class="food">
        <div><h3>${f.name}</h3><p>${f.desc}</p><b>₦${f.price}</b></div>
        <button onclick="addToCart(${f.id})">Add +</button>
      </div>`;
  });
}

function addToCart(id) {
  cart.push(foods.find(f => f.id === id));
  showCart();
}

function removeItem(i) { cart.splice(i, 1); showCart(); }

function showCart() {
  const div = document.getElementById("cartItems");
  let total = 0;
  if (cart.length === 0) div.innerHTML = "Cart is empty";
  else {
    div.innerHTML = "";
    cart.forEach((item, i) => {
      total += item.price;
      div.innerHTML += `<div class="cart-item"><span>${item.name} - ₦${item.price}</span> <button onclick="removeItem(${i})">X</button></div>`;
    });
  }
  document.getElementById("total").innerText = "Total: ₦" + total;
}

function getTotal() { return cart.reduce((s, i) => s + i.price, 0); }

// STEP 1: Go to payment page
function goToPayment() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;
  if (cart.length === 0) return alert("Your cart is empty!");
  if (!name || !phone || !address) return alert("Please fill your name, phone and address");

  document.getElementById("orderPage").classList.add("hidden");
  document.getElementById("paymentPage").classList.remove("hidden");
  document.getElementById("orderSummary").innerText = `Order for ${name} - Delivery to: ${address}`;
  document.getElementById("payTotal").innerText = "Amount to Pay: ₦" + getTotal();
  window.scrollTo(0,0);
}

function backToOrder() {
  document.getElementById("paymentPage").classList.add("hidden");
  document.getElementById("orderPage").classList.remove("hidden");
}

function selectPay(method) {
  payMethod = method;
  document.getElementById("optCard").classList.toggle("active", method === 'card');
  document.getElementById("optTransfer").classList.toggle("active", method === 'transfer');
  document.getElementById("cardForm").classList.toggle("hidden", method !== 'card');
  document.getElementById("transferForm").classList.toggle("hidden", method !== 'transfer');
  document.getElementById("payBtn").innerText = method === 'card' ? "Pay Now" : "I Have Paid";
}

function openConfirmation() {
  if (payMethod === 'card') {
    const num = document.getElementById("cardNumber").value;
    const exp = document.getElementById("cardExpiry").value;
    const cvv = document.getElementById("cardCvv").value;
    if (!num || !exp || !cvv) return alert("Please fill your card details");
    if (num.replace(/\s/g, '').length < 16) return alert("Invalid card number");
  }

  const dialog = document.getElementById("exampleDialog");
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function closeConfirmation() {
  const dialog = document.getElementById("exampleDialog");
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

function cancelConfirmation() {
  closeConfirmation();
  backToOrder();
}

// STEP 2: Pay
function payNow() {
  if (payMethod === 'card') {
    const num = document.getElementById("cardNumber").value;
    const exp = document.getElementById("cardExpiry").value;
    const cvv = document.getElementById("cardCvv").value;
    if (!num || !exp || !cvv) return alert("Please fill your card details");
    if (num.replace(/\s/g,'').length < 16) return alert("Invalid card number");
  }

  closeConfirmation();
  const btn = document.getElementById("payBtn");
  btn.innerText = "Processing...";
  btn.disabled = true;

  // Fake processing - replace this with real Paystack/Flutterwave later
  setTimeout(() => {
    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    document.getElementById("payMsg").innerText = `✅ Payment Successful! Thanks ${name}, your order of ₦${getTotal()} is on the way to ${address}.`;
    cart = [];
    showCart();
    btn.innerText = payMethod === 'card' ? "Pay Now" : "I Have Paid";
    btn.disabled = false;
    setTimeout(() => {
      document.getElementById("payMsg").innerText = "";
      backToOrder();
    }, 5000);
  }, 2000);
}

showMenu();