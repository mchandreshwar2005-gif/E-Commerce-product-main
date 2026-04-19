let data = JSON.parse(localStorage.getItem('selectedProduct'));
function productsInfo(){
  if(data){
    let product = data;
    document.querySelector(".product-description")
    .innerHTML = `
    <div class="img-info">
      <img src="${data.imgLink}">
      <div class="product-name">${product.name}</div>
      <div class="price">${product.price}</div>
    </div>
    <div class="description">
      <h4>Description</h4>
      <p>${product.info}</p>
      <div>
        <div class="added-to-cart added-cart-item"></div>
        <button class="Add-to-cart-button" onclick="productsCartInfo();">
        Add to Cart</button>
      </div>
    </div>`;
  }
  else {
    document.getElementById("product-info").textContent = "No product data found.";
  }
}

function productsCartInfo(){
  if(data){
    let product = data;
    document.querySelector(".product-description")
    .innerHTML = `
    <div class="img-info">
      <img src="${data.imgLink}">
      <div class="product-name">${product.name}</div>
      <div class="price">${product.price}</div>
    </div>
    <div class="description">
      <h4>Description</h4>
      <p>${product.info}</p>
      <div>
        <div class="added-to-cart added-cart-item">Added to Cart</div>
        <button class="Add-to-cart-button" onclick="addToCart()">
        Add to Cart</button>
      </div>
    </div>`;
  }
  else {
    document.getElementById("product-info").textContent = "No product data found.";
  }
  setTimeout(() => {
    productsInfo();
    addToCart();
  }, 1500);
}


let cartItem = JSON.parse(localStorage.getItem('cartItem')) || [];
let bool = false;
function addToCart(){
  let index = checkItem();
  if(index >= 0){
    data.quantity++;
    cartItem[index].quantity++;
  }
  else{
    data.quantity++;
    cartItem.push(data);
  }
  localStorage.setItem("cartItem", JSON.stringify(cartItem));
  console.log(cartItem);
}

function checkItem(){
  for(let i = 0; i < cartItem.length; i++){
    if(cartItem[i].name === data.name){
      return i;
    }
  }
  return -1;
}
productsInfo();
