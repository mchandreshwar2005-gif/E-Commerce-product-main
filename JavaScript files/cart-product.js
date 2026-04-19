function cartView(){
  let data = JSON.parse(localStorage.getItem('cartItem'));
  let items = '';
  let cost = '';
  let total = 0;
  if(data){
    for(let i = 0; i < data.length; i++){
      let ob = data[i];
      items += `<div class="cart-items-sty">
      <img src="${ob.imgLink}">
      <p class="cart-product-name">${ob.name}</p><div class="pro-bottom">
      <div class="product-price-sty">${ob.price}</div>
      <div class="product-price-sty">Qunatity: ${ob.quantity}</div>
      <button class="delete-button" onclick="removeCartItem(${i});">
      Delete</button>
      </div></div>`;
      console.log(ob.price);
      console.log(ob.quantity);
      let price = (ob.price) * (ob.quantity);
      console.log(price);
      total += price;
      console.log(total);
      cost += `<div>
      <span>${ob.name}: ${price}</span>
      </div>`;
    }
    document.querySelector(".cart-list")
    .innerHTML = items;
    document.querySelector(".total-amt")
    .innerHTML = `${cost}
    <hr class="line"></hr>
    <span>Toatal amount: ${total}</span>
    <button class="pay-button">Pay</button>`;
    localStorage.setItem("cartItem", JSON.stringify(data));
  }
  else{
    document.querySelector(".cart-list")
    .innerHTML = "Cart is Empty";
  }
   const user = JSON.parse(localStorage.getItem('userId'));
    document.querySelector(".cart-head-right")
    .innerHTML = `
      <span>${user}</span>
      <span onclick="homePage();">Home</span>
      <span onclick="backLogin();">Logout</span>`;
    localStorage.setItem("userId", JSON.stringify(user));
}

cartView();

function removeCartItem(index){
  let obj = JSON.parse(localStorage.getItem('cartItem'));
  if(obj[index].quantity > 1){
    obj[index].quantity--;
  }
  else{
    obj.splice(index, 1);
  }
  localStorage.setItem("cartItem", JSON.stringify(obj));
  cartView();
}

function backLogin(){
  window.location.href = "login-page.html";
}

function homePage(){
  window.location.href = "Home-page.html";
}
