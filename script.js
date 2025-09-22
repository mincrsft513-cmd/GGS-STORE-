
<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>GGS Store - الحيوانات</title>
<style>
body { font-family: Arial, sans-serif; margin:0; padding:0; background:#cce7ff; }
nav { display:flex; justify-content:center; background:#005f99; position:sticky; top:0; z-index:10; }
nav a { color:#fff; text-decoration:none; margin:10px 20px; font-weight:bold; }
nav a:hover { text-decoration:underline; }
#products { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:20px; padding:20px; max-width:1200px; margin:40px auto 20px auto; }
.card { background:#fff; border-radius:10px; box-shadow:0 2px 5px rgba(0,0,0,0.2); padding:10px; text-align:center; }
.card img { max-width:100%; border-radius:10px; height:140px; object-fit:contain; background:#f8f8f8; }
.card button { background:#4CAF50; color:#fff; border:none; padding:10px 16px; margin-top:10px; border-radius:5px; cursor:pointer; font-weight:bold; }
.card button:hover { background:#45a049; }
#cart-btn { position:fixed; top:15px; right:15px; background:#ff9800; color:#fff; border:none; padding:10px 15px; border-radius:8px; cursor:pointer; font-weight:bold; z-index:20; }
#cart-overlay { display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:999; }
#cart-modal { display:none; position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); background:#fff; border:2px solid #005f99; padding:20px; border-radius:10px; z-index:1000; width:340px; max-width:90%; }
#cart-items div { margin-bottom:10px; display:flex; gap:8px; align-items:center; }
#cart-items img { width:48px; height:48px; object-fit:contain; border-radius:6px; background:#f8f8f8; }
.qty-btn { padding:4px 8px; border:none; border-radius:6px; cursor:pointer; font-weight:bold; }
.qty-btn.plus { background:#2ecc71; color:#fff; }
.qty-btn.minus { background:#e74c3c; color:#fff; }
.remove-btn { background:#aaa; color:#fff; border:none; padding:4px 8px; border-radius:6px; cursor:pointer; }
footer { background:#007acc; color:#fff; text-align:center; padding:10px; margin-top:20px; }
@media (max-width:600px){ nav{flex-direction:column;} }
</style>
<script src="https://cdn.emailjs.com/dist/email.min.js"></script>
<script>
(function(){ emailjs.init("YOUR_PUBLIC_KEY"); })(); // ضع هنا مفتاحك العام من EmailJS
</script>
</head>
<body>

<nav>
  <a href="index.html">الرئيسية</a>
  <a href="products.html">الحيوانات</a>
  <a href="about.html">من نحن</a>
  <a href="contact.html">تواصل معنا</a>
</nav>

<button id="cart-btn">🛒 <span id="cart-count">0</span></button>

<div id="products">
  <!-- مثال بطاقة حيوان -->
  <div class="card">
    <img src="images/dragonfly.png" alt="Dragonfly - اليعسوب">
    <h3>Dragonfly - اليعسوب</h3>
    <p>السعر: 4.000 OMR</p>
    <button onclick="addToCart('Dragonfly - اليعسوب', 4.000, this.parentElement.querySelector('img').src)">أضف للسلة</button>
  </div>
  <div class="card">
    <img src="images/mimic_octopus.png" alt="Mimic Octopus - الأخطبوط المقلد">
    <h3>Mimic Octopus - الأخطبوط المقلد</h3>
    <p>السعر: 4.100 OMR</p>
    <button onclick="addToCart('Mimic Octopus - الأخطبوط المقلد', 4.100, this.parentElement.querySelector('img').src)">أضف للسلة</button>
  </div>
  <!-- كرر نفس البلوك لكل الحيوانات الباقية -->
</div>

<div id="cart-overlay" onclick="closeCart()"></div>

<div id="cart-modal">
  <h2>🛒 سلة المشتريات</h2>
  <div id="cart-items"></div>
  <p id="cart-total"></p>
  <button onclick="closeCart()">إغلاق</button>
  <button onclick="showCheckout()">إتمام الشراء</button>
</div>

<div id="checkout-modal" style="display:none; position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
     background:#fff; border:2px solid #005f99; padding:20px; border-radius:10px; z-index:1001; width:350px;">
  <h2>إتمام الشراء</h2>
  <input type="text" id="roblox-username" placeholder="يوزر روبلوكس" style="width:100%; margin-bottom:10px; padding:8px;">
  <input type="email" id="email" placeholder="الإيميل" style="width:100%; margin-bottom:10px; padding:8px;">
  <input type="file" id="account-image" style="margin-bottom:10px;">
  <button onclick="submitOrder()">إرسال الطلب</button>
  <button onclick="closeCheckout()">إغلاق</button>
</div>

<footer>جميع الحقوق محفوظة © 2025</footer>

<script>
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
const cartBtn = document.getElementById('cart-btn');
const cartCountSpan = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsDiv = document.getElementById('cart-items');
const cartTotalDiv = document.getElementById('cart-total');
const overlay = document.getElementById('cart-overlay');
const checkoutModal = document.getElementById('checkout-modal');

cartBtn.onclick = showCart;

function addToCart(name, price, img) {
  const existing = cart.find(i => i.name === name);
  if(existing) existing.qty++;
  else cart.push({name, price, img, qty:1});
  saveCart(); renderCart(); alert("✅ تم إضافة " + name + " إلى السلة!");
}

function showCart(){ renderCart(); cartModal.style.display='block'; overlay.style.display='block'; }
function closeCart(){ cartModal.style.display='none'; overlay.style.display='none'; }
function showCheckout(){ checkoutModal.style.display='block'; overlay.style.display='block'; }
function closeCheckout(){ checkoutModal.style.display='none'; overlay.style.display='none'; }

function renderCart() {
  cartItemsDiv.innerHTML = '';
  let total = 0;
  cart.forEach((item,index)=>{
    total+=item.price*item.qty;
    cartItemsDiv.innerHTML+=`
      <div>
        <img src="${item.img}" alt="${item.name}">
        <div style="flex:1">
          <div style="font-weight:bold">${item.name}</div>
          <div>${item.qty} × ${item.price.toFixed(3)} OMR</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
          <div>
            <button class="qty-btn minus" onclick="decreaseQty(${index})">➖</button>
            <button class="qty-btn plus" onclick="increaseQty(${index})">➕</button>
          </div>
          <button class="remove-btn" onclick="removeFromCart('${item.name.replace(/'/g,"\\'")}')">حذف</button>
        </div>
      </div>`;
  });
  cartTotalDiv.textContent = "الإجمالي: " + total.toFixed(3) + " OMR";
  cartCountSpan.textContent = cart.reduce((s,i)=>s+i.qty,0);
}

function increaseQty(index){ cart[index].qty++; saveCart(); renderCart(); }
function decreaseQty(index){ if(cart[index].qty>1) cart[index].qty--; else cart.splice(index,1); saveCart(); renderCart(); }
function removeFromCart(name){ cart = cart.filter(i=>i.name!==name); saveCart(); renderCart(); }
function saveCart(){ localStorage.setItem('cart',JSON.stringify(cart)); }

function submitOrder(){
  const username = document.getElementById('roblox-username').value;
  const email = document.getElementById('email').value;
  const image = document.getElementById('account-image').files[0];
  if(!username || !email || !image){ alert("يرجى ملء كل الحقول!"); return; }

  emailjs.send("service_1niad14", "template_iap3f1y", {
      username: username,
      email: email,
      image: image.name
  }).then(()=> {
      alert("✅ تم إرسال الطلب بنجاح!");
      cart=[]; saveCart(); renderCart(); closeCheckout(); closeCart();
  }).catch(err=>{ alert("❌ حدث خطأ أثناء الإرسال: "+err); });
}

renderCart();
</script>

</body>
</html>
