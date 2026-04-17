

let signup = document.getElementById("signup");

signup.addEventListener('submit' , (e)=>{
e.preventDefault()

let firstname = document.getElementById('first-name').value;
let lastname = document.getElementById("lastname").value;
let email = document.getElementById('email').value;
let password = document.getElementById('password').value;
let rePassword = document.getElementById("re-password").value;

if (password !== rePassword) {
    alert('Password does not match')
    return
}

let userDetails = {
    firstname,
    lastname,
    email,
    password,
};
let Newuser= JSON.parse(localStorage.getItem('users'))||[];

Newuser.push(userDetails)
localStorage.setItem('users' , JSON.stringify(Newuser));

alert('Your Registration is Complete');

signup.reset();

} );       
let show = document.querySelector('.show1');
show.addEventListener('click', (e)=>{
    let box = document.getElementById('password')
    if (box.type === 'password') {
        box.type = 'text'
    } else {
        box.type = 'password'
    }
})
let shows = document.querySelector('.show2');
shows.addEventListener('click', (e)=>{
    let box = document.getElementById('re-password');
    if (box.type === 'password') {
        box.type = 'text'
    } else {
        box.type = 'password'
    }
})