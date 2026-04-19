let arr = [
  {
    imgLink:"Images/1.jpeg",name:"Campus oxyfit",price:10000,quantity:0,
    info:"Lightweight and flexible, these shoes are perfect for jogging, walking, or gym workouts. They feature breathable mesh uppers with cushioned insoles and anti-skid soles, providing great grip and comfort."
  },
  {
    imgLink:"Images/2.jpeg",name:"Sparx SM-482",price:12000,quantity:0,
    info:"These stylish sneakers come with a synthetic leather finish and durable outer sole. Designed for a trendy urban look, they pair well with casual outfits and offer good foot support for all-day wear."
  },
  {
    imgLink:"Images/3.jpeg", name:"SWIB R-001", price:15000,quantity:0,
    info:"Designed for comfort and ease, these slip-on shoes are made from soft knit fabric with memory foam cushioning. Lightweight and breathable, they’re ideal for daily errands and long walks."
  },
  {
    imgLink:"Images/4.jpeg", name:"RedTape RTK0035", price:19000,quantity:0,
    info:"Rugged and tough, these shoes are built for hiking and trail adventures. With reinforced toe protection, high-traction outsoles, and ankle support, they ensure safety and comfort on rough terrain."
  },
  {
    imgLink:"Images/5.jpeg",name:"Pan Super Sonic 3",price:10000,quantity:0,
    info:"With a sleek synthetic leather design, cushioned footbed, and non-slip sole, these formal shoes offer a smart look and reliable comfort. Ideal for office wear or formal events."
  },
  {
    imgLink:"Images/6.jpeg",name:"Nike InfinityRN 4",price:20000,quantity:0,
    info:'A timeless classic in streetwear, the Air Force 1 features a durable leather upper, Nike Air cushioning, and a clean, iconic silhouette. It offers both style and comfort, making it a versatile staple.'
  },
  {
    imgLink:'Images/7.jpeg',name:'Nike Free RN 4.0',price:18000,quantity:0,
    info:'A neutral running shoe with responsive Zoom Air units and a breathable engineered mesh upper. It is designed to deliver cushioning, flexibility, and durability for runners of all levels.'
  },
  {
    imgLink:'Images/8.jpeg',name:'Nike Dunk Low',price:16000,quantity:0,
    info:'Budget-friendly running shoes with a soft foam midsole, lightweight textile upper, and a simple, clean design. Perfect for beginners or casual fitness enthusiasts.'
  },
  {
    imgLink:'Images/9.jpeg',name:'Nike Air Force 1',price:14000,quantity:0,
    info:'Originally made for basketball, the Dunk Low has become a fashion icon. Featuring a leather upper and padded collar, it combines retro style with modern comfort.'
  },
  {
    imgLink:'Images/10.jpeg',name:'Nike Air Max 97',price:20000,quantity:0,
    info:'Designed for basketball players, this model offers full-length Zoom Air cushioning, durable mesh construction, and aggressive traction. It provides support and responssiveness on the court.'
  }
];

function getImage(){
  let data = '';
  for(let i = 0; i < 5; i++){
    let obj = arr[i];
    data += `<div class="product-place">
    <img src="${obj.imgLink}" class="img-size">
    <div class="product-sty">
    <div class="product-name-sty">${obj.name}</div>
    <div class="product-price-sty">${obj.price}</div>
    <button class="product-button" onclick="recentItems(${i});">
    Product Info</button></div>
    </div>`;
  }
  document.querySelector(".asian-products")
  .innerHTML = data;
  data = ''; 
  for(let i = 5; i < 10; i++){
    let obj = arr[i];
    data += `<div class="product-place">
    <img src="${obj.imgLink}" class="img-size">
    <div class="product-sty">
    <div class="product-name-sty">${obj.name}</div>
    <div class="product-price-sty">${obj.price}</div>
    <button class="product-button" onclick="recentItems(${i});">
    Product Info</button></div>
    </div>`;
  }
  document.querySelector(".nike-products")
  .innerHTML = data; 
  let viewData = '';
  let items = JSON.parse(localStorage.getItem('recentView')) || [];
  for(let i = 0; i < items.length; i++){
    let obj = items[i];
    viewData += `<div class="product-place">
    <img src="${obj.imgLink}" class="img-size">
    <div class="product-sty">
    <div class="product-name-sty">${obj.name}</div>
    <div class="product-price-sty">${obj.price}</div>
    <button class="product-button" onclick="recentItems(${i});">
    Product Info</button></div>
    </div>`;
  }
  document.querySelector(".recent-viewed")
  .innerHTML = viewData;
  localStorage.setItem("recentView", JSON.stringify(items));
  const user = JSON.parse(localStorage.getItem('userId'));
  document.querySelector(".head-right")
  .innerHTML = `<span>${user}</span>
    <span onclick="cartPage();">Cart</span>
    <span onclick="openLogin();">Logout</span>`;
  localStorage.setItem("userId", JSON.stringify(user));
}

function newPage(index){
  localStorage.removeItem("selectedProduct");
  localStorage.setItem("selectedProduct", JSON.stringify(arr[index]));
  window.location.href = "product-info.html";
}

function cartPage(){
  window.location.href = 'cartProducts.html';
}

function openLogin(){
  window.location.href = "login-page.html";
}

function recentItems(index){
  let items = JSON.parse(localStorage.getItem('recentView')) || [];
  let bool = false;
  for(let i = 0; i < items.length; i++){
    if(arr[index].name === items[i].name){
      bool = true;
      items.splice(i, 1);
      items.unshift(arr[index]);
      break;
    }
  }
  if(items.length < 5 && bool === false){
    items.unshift(arr[index]);
  }
  else if(items.length === 5 && bool === false){
    items.splice(items.length - 1, 1);
    items.unshift(arr[index]);
  }
  localStorage.setItem("recentView", JSON.stringify(items));
  getImage();
  newPage(index);
}
getImage();