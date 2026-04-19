function userDetails(){
  let userDetail = JSON.parse(localStorage.getItem('userDetails')) || [];
  const userName = document.querySelector(".user-name");
  const user = userName.value;
  for(let i = 0; i < userDetail.length; i++){
    if(user === userDetail[i].name){
      const pass = document.querySelector(".password");
      const password = pass.value;
      console.log(password);
      if(password === userDetail[i].password){
        const arr = [];
        localStorage.removeItem("userId");
        arr.push(user);
        localStorage.setItem("userId", JSON.stringify(arr)); 
        window.location.href = "Home-page.html";
      }
      else{
        alert("Enter correct username");
      }
      JSON.parse(localStorage.getItem('userDetails'));
      return;
    }
  }
  JSON.parse(localStorage.getItem('userDetails'));
  alert("Enter correct username");
}

// Register Page JavaScript.
function newRegisterPage(){
  window.location.href = "register.html";
}

function newUserEntry(){
  let userDetail = JSON.parse(localStorage.getItem('userDetails')) || [];
  const userName = document.querySelector(".user-name");
  const user = userName.value;
  const pass = document.querySelector(".password");
  const password = pass.value;
  for(let i = 0; i < userDetail.length; i++){
    if(user === userDetail[i].name){
      if(password === userDetail[i].password){
        alert("User already Exists");
        return;
      }
    }
  }
  if(user && password){
    userDetail.push({name:user, password:password});
    localStorage.setItem("userDetails", JSON.stringify(userDetail));
    window.location.href = "login-page.html";
  }
  else{
    alert("Enter userName or Password");
  }
}
