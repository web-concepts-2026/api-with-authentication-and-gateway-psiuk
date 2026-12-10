// Base URL: https://http-api-1.zavhorodnii.org
// Docs:     https://http-api-1.zavhorodnii.org/doc
const productList = document.getElementById('products')
const counter = document.getElementById('counter')
const statuss = document.getElementById('status')
const loginForm = document.getElementById('login-form')
const loginInput = document.getElementById('login-input')
const passwordInput = document.getElementById('password-input')
const submitBtn = document.getElementById('submit-btn')
const errorP = document.getElementById('error-p')
const mainEl = document.querySelector('main');
const userPanel = document.getElementById('user-panel');
const logoutBtn = document.getElementById('logout-btn');

let LIMIT=3
let TOTAL = 0
let MAXPAGE = 0
let CurrentPage=1;
let [prevBut,nextBut] = document.querySelectorAll('.pagination-btn');
async function getProducts(page=1, limit=LIMIT){
    let url = `/api/products?page=${page}&limit=${limit}`;
    let response = await fetch(url,{
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    if(response.status===401){
      showLogin();
      return null;
    }
    if(!response.ok){
       throw new Error("Products aren`t fetched");
    }
    let {data,pagination} = await response.json();
    TOTAL = pagination.total;
    MAXPAGE = Math.ceil(TOTAL/LIMIT)
    return data;
}
function decodeToken(token){
    try{
      const codedPayload=token.split('.')[1];
      const payload=JSON.parse(atob(codedPayload));
      return payload.login;
    }
    catch(err){
      return null;
    }
}
function showLogin() {
  localStorage.removeItem('token');
  loginForm.hidden = false;
  mainEl.hidden = true;
  userPanel.hidden = true;
  loginForm.reset();
}
function showProducts(token) {
  const login = decodeToken(token);
  if (!login) {
    showLogin();
    return;
  }
  document.getElementById('user-login').innerText = login;
  loginForm.hidden = true;
  mainEl.hidden = false;
  userPanel.hidden = false;
  main();
}
/* <div class="product-top">
            <h2 class="product-title">Wireless Earbuds Mini</h2>
            <span class="label label-sale">-20%</span>
          </div>
  */
function createProductEl(product){
  let productLi = document.createElement('li');
  productLi.className="product";
  let labelSpan = document.createElement('span');
  labelSpan.className="label label-sale";

  let thumbDiv = document.createElement('div');
  thumbDiv.className="product-thumb";
  let infoDiv = document.createElement('div');
  infoDiv.className="product-info";
  let topDiv = document.createElement('div');
  topDiv.className="product-top";
  let titleH2 = document.createElement('h2');
  titleH2.className="product-title";
  titleH2.innerText=product.name;
  let descP = document.createElement('p');
  descP.className="product-desc";
  descP.innerText=product.description;
  let specsdL=document.createElement('dl');
  specsdL.className="product-specs";
  let divEl_1=document.createElement('div');
  let dtEL_1 =document.createElement('dt');
  dtEL_1.innerText="SKU";
  let ddEL_1 =document.createElement('dd');
  ddEL_1.innerText=product.sku
  let divEl_2=document.createElement('div');
  let dtEL_2 =document.createElement('dt');
  dtEL_2.innerText="Rating"
  let ddEL_2 =document.createElement('dd');
  ddEL_2.innerText=`${product.rating_average}/5 (${product.rating_count})`
  let divEl_3=document.createElement('div');
  let dtEL_3 =document.createElement('dt');
  dtEL_3.innerText="Weight"
  let ddEL_3 =document.createElement('dd');
  ddEL_3.innerText=`${product.weight} kg`
  let sideDiv = document.createElement('div');
  sideDiv.className="product-side"
  let priceP = document.createElement('p');
  priceP.className="price";
  let stockP=document.createElement('p')
  stockP.className="stock in-stock"
  stockP.innerText=`In stock · ${product.stock_quantity} pcs`
  let buttonBt = document.createElement('button')
  buttonBt.className ="btn btn-primary"
  buttonBt.innerText="Add to wishlist"
  
  topDiv.appendChild(titleH2);
  if(product.is_featured==1) {
   // <span class="label label-featured">Featured</span>
    productLi.className="product featured";
    let spLb=document.createElement('span');
    spLb.className="label label-featured";
    spLb.innerText="Featured";
    topDiv.appendChild(spLb);
  }
  divEl_1.appendChild(dtEL_1);
  divEl_2.appendChild(dtEL_2);
  divEl_3.appendChild(dtEL_3);
  divEl_1.appendChild(ddEL_1);
  divEl_2.appendChild(ddEL_2);
  divEl_3.appendChild(ddEL_3);
  specsdL.appendChild(divEl_1);
  specsdL.appendChild(divEl_2);
  specsdL.appendChild(divEl_3);
  if(product.is_featured==0 && product.stock_quantity<=product.min_stock_level){
    productLi.className="product low-stock"
    stockP.className="stock low"
    stockP.innerText=`Low stock · ${product.stock_quantity} pcs`
  }
  if(product.sale_price!=null && product.price>product.sale_price){
    /*
    <p class="price">
            <span class="sale">$1,199.99</span>
            <span class="old-price">$1,299.99</span>
          </p>
          */
    let sp1 = document.createElement('span');
    sp1.className="sale";
    sp1.innerText=`$${product.sale_price}`
    let sp2 = document.createElement('span');
    sp2.className="old-price";
    sp2.innerText=`$${product.price}`
    priceP.appendChild(sp1);
    priceP.appendChild(sp2);
    labelSpan.innerText=`-${Math.round((product.price-product.sale_price)/product.price*100)}%`
   topDiv.appendChild(labelSpan);

  }
  else priceP.innerText=`$${product.price}`
  infoDiv.appendChild(topDiv);
  infoDiv.appendChild(descP);
  infoDiv.appendChild(specsdL);
  sideDiv.appendChild(priceP);
  sideDiv.appendChild(stockP);
  sideDiv.appendChild(buttonBt);
  
  productLi.appendChild(thumbDiv);
  productLi.appendChild(infoDiv);
  productLi.appendChild(sideDiv);
  
  return productLi;
}

async function prevclicked(){
    if(CurrentPage<=1){
      return;
    }
    CurrentPage--;
    counter.innerText=`${CurrentPage} / ${MAXPAGE}`
    statuss.innerText=`Showing ${Math.max(LIMIT*CurrentPage-LIMIT+1, 1)}-${Math.min(LIMIT*CurrentPage, TOTAL)} of ${TOTAL} products`
    await loadProducts();
}
async function nextclicked(){
    if(CurrentPage>=MAXPAGE){
      return;
    }
    CurrentPage+=1;
    counter.innerText=`${CurrentPage} / ${MAXPAGE}`
     statuss.innerText=`Showing ${Math.max(LIMIT*CurrentPage-LIMIT+1, 1)}-${Math.min(LIMIT*CurrentPage, TOTAL)} of ${TOTAL} products`
    await loadProducts();
}


async function init(){
    counter.innerText=`${CurrentPage} / ${MAXPAGE}`
    statuss.innerText=`Showing ${Math.max(LIMIT*CurrentPage-LIMIT+1, 1)}-${Math.min(LIMIT*CurrentPage, TOTAL)} of ${TOTAL} products`
    prevBut.onclick = prevclicked;
    nextBut.onclick = nextclicked;
}
async function loadProducts(){
  try{
    let products = await getProducts(CurrentPage);
    if(!products) return;
    let fragment = new DocumentFragment();
    for(let product of products){
        let productEL = createProductEl(product);
      
        fragment.appendChild(productEL);
    }
    productList.replaceChildren(fragment);
  }
  catch(e){

  }
  
}
async function main(){
  CurrentPage=1;
  await loadProducts();
  init();
}

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorP.hidden = true;
  const login = loginInput.value;
  const password = passwordInput.value;
  const response = await fetch('/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ login, password })
  });

  if(response.status===401) {
    errorP.innerText="Wrong login or password";
    errorP.hidden = false;
    return;
  }
  else if(!response.ok){
    errorP.innerText='Login failed';
    errorP.hidden = false;
    return;
  }

  if (response.ok) {
    const { token } = await response.json();
    localStorage.setItem('token', token);
    showProducts(token);
  }

  });

logoutBtn.addEventListener('click', showLogin);
const storedToken = localStorage.getItem('token');
if (storedToken) {
  showProducts(storedToken);
} else {
  showLogin();
}