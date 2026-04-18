let login = document.getElementById("login");

login.addEventListener('submit' , (e)=>{
    e.preventDefault()
    
let email = document.getElementById('email').value.trim();
let password = document.getElementById('password').value.trim();
let errorEmail = document.querySelector('.error-email')
let isValid = true;
let errorPassword = document.querySelector('.error-password')
if (email === '') {
    errorEmail.innerHTML = `Email is required`;
    isValid =false;
}
if (password === '') {
    errorPassword.innerHTML = `Password is required`;
    isValid =false;
}


let Newuser= JSON.parse(localStorage.getItem('users'))||[];

let Existuser = Newuser.find(user => user.email === email);

if (!Existuser) {
    errorEmail.innerHTML = "Invalid email";
    return;
}
if (Existuser.password !== password){
    errorPassword.innerHTML=`Incorrect Password`
    isValid =false;
}

if(!isValid){return;};

alert('Welcome ' + Existuser.firstname)


login.reset();
} );       


let show = document.querySelector('.show1');
show.addEventListener('click', (e)=>{
  let box = document.getElementById('password')
  if (box.type === 'password') {
      box.type = 'text'
  } else {
      box.type = 'password'
  }
});