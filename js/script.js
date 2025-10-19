// Simple static product catalog + cart using localStorage
const PRODUCTS = [
  {id:1,title:'Blue T-Shirt',price:19.99,desc:'Comfortable cotton tee',img:'https://picsum.photos/seed/p1/400/300'},
  {id:2,title:'Running Shoes',price:79.5,desc:'Lightweight running shoes',img:'https://picsum.photos/seed/p2/400/300'},
  {id:3,title:'Leather Wallet',price:39.0,desc:'Slim leather wallet',img:'https://picsum.photos/seed/p3/400/300'},
  {id:4,title:'Sunglasses',price:24.99,desc:'UV protection sunglasses',img:'https://picsum.photos/seed/p4/400/300'},
  {id:5,title:'Backpack',price:59.99,desc:'Everyday carry backpack',img:'https://picsum.photos/seed/p5/400/300'},
]

const $products = document.getElementById('products')
const $cartBtn = document.getElementById('cartBtn')
const $cartCount = document.getElementById('cartCount')
const $cartDrawer = document.getElementById('cartDrawer')
const $cartItems = document.getElementById('cartItems')
const $cartTotal = document.getElementById('cartTotal')
const $closeCart = document.getElementById('closeCart')
const $checkoutBtn = document.getElementById('checkoutBtn')
const $search = document.getElementById('searchInput')

let cart = JSON.parse(localStorage.getItem('cart_v1') || '{}')

function saveCart(){
  localStorage.setItem('cart_v1', JSON.stringify(cart))
  renderCart()
}

function formatMoney(n){return n.toFixed(2)}

function renderProducts(list){
  $products.innerHTML = ''
  list.forEach(p=>{
    const card = document.createElement('article')
    card.className = 'card'
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h4>${p.title}</h4>
      <p>${p.desc}</p>
      <div class="meta">
        <div class="price">$${formatMoney(p.price)}</div>
        <button data-id="${p.id}">Add</button>
      </div>
    `
    const btn = card.querySelector('button')
    btn.addEventListener('click',()=>{
      addToCart(p.id)
    })
    $products.appendChild(card)
  })
}

function renderCart(){
  const items = Object.values(cart)
  $cartItems.innerHTML = ''
  if(items.length===0){
    $cartItems.innerHTML = '<div style="color:#6b7280">Your cart is empty</div>'
  }
  let total = 0
  items.forEach(ci=>{
    total += ci.price*ci.qty
    const row = document.createElement('div')
    row.className = 'cart-item'
    row.innerHTML = `
      <img src="${ci.img}" alt="${ci.title}">
      <div class="info">
        <div style="font-weight:600">${ci.title}</div>
        <div style="color:#6b7280">$${formatMoney(ci.price)} x ${ci.qty}</div>
      </div>
      <div class="actions">
        <button data-action="minus" data-id="${ci.id}">-</button>
        <button data-action="plus" data-id="${ci.id}">+</button>
        <button data-action="remove" data-id="${ci.id}">✕</button>
      </div>
    `
    row.querySelector('[data-action="minus"]').addEventListener('click',()=>{
      updateQty(ci.id, ci.qty-1)
    })
    row.querySelector('[data-action="plus"]').addEventListener('click',()=>{
      updateQty(ci.id, ci.qty+1)
    })
    row.querySelector('[data-action="remove"]').addEventListener('click',()=>{
      removeFromCart(ci.id)
    })
    $cartItems.appendChild(row)
  })
  $cartTotal.textContent = formatMoney(total)
  const count = items.reduce((s,i)=>s+i.qty,0)
  $cartCount.textContent = count
}

function addToCart(id){
  const p = PRODUCTS.find(x=>x.id===id)
  if(!p) return
  if(cart[id]) cart[id].qty += 1
  else cart[id] = {...p, qty:1}
  saveCart()
  openCart()
}

function updateQty(id,newQty){
  if(!cart[id]) return
  if(newQty<=0){ delete cart[id] } else { cart[id].qty = newQty }
  saveCart()
}

function removeFromCart(id){ delete cart[id]; saveCart() }

function openCart(){
  $cartDrawer.classList.add('open')
  $cartDrawer.setAttribute('aria-hidden','false')
}
function closeCart(){
  $cartDrawer.classList.remove('open')
  $cartDrawer.setAttribute('aria-hidden','true')
}

$cartBtn.addEventListener('click',openCart)
$closeCart.addEventListener('click',closeCart)
$checkoutBtn.addEventListener('click',()=>{
  if(Object.keys(cart).length===0){alert('Your cart is empty');return}
  // demo checkout: clear cart and show message
  const items = Object.values(cart).map(i=>`${i.qty} x ${i.title}`).join('\n')
  alert('Thank you for your order!\n\n' + items + '\n\n(This is a demo checkout.)')
  cart = {}
  saveCart()
  closeCart()
})

$search.addEventListener('input',e=>{
  const q = e.target.value.trim().toLowerCase()
  if(!q) renderProducts(PRODUCTS)
  else renderProducts(PRODUCTS.filter(p=> p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)))
})

// init
renderProducts(PRODUCTS)
renderCart()
