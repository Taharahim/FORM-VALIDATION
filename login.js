let login = document.getElementById("login");

login.addEventListener('submit' , (e)=>{
    e.preventDefault()
    
let email = document.getElementById('email').value;
let password = document.getElementById('password').value;

let userDetails = {
    email,
    password,
};
let Newuser= JSON.parse(localStorage.getItem('users'))||[];

let Existuser = Newuser.find(user => user.email === email && user.password === password);
if (Existuser) {
    alert('Welcome' + Existuser.firstname)
}else{
    alert('There is an error in email or password')
}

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