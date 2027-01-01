// OOP Concepts Understand ::

// const user = {
//     fullname : "Ayush Kumar",
//     age : 28,
//     isLoggedIn : true,

//     getUserDetails : function(){
//         // console.log(`Username is : ${this.fullname}`);
//         // console.log(this);
//     }
// }

// // console.log(user);
// // console.log(user.getUserDetails());


// ----> Constructors
// const promiseOne = new Promise();    // Here new keyword is our constructor function.
// const myDate = new Date() // same defination 


// function User(username, age, state, coursename) {
//     this.username = username,
//     this.age = age,
//     this.state = state,
//     this.coursename = coursename

//     return this
// }

// const userOne = new User('Ayush Kumar', 22, "Bangluru", "Masters in Computer application (MCA)");
// const userTwo = new User('Shiwali Mehta', 27, "Himachal Pradesh", "Bechelors in Arts");
// console.log(userOne);
// console.log(userTwo);



// ------------------------------------------------------------------------------------------->
// ------------------------------------------------------------------------------------------->


// ## Getter & Shetter and Stack Overflow in javacsript.

// class User {

//     constructor(username, email, password){
//         this.username = username;
//         this.email = email;
//         this.password = password;
//     }

// }

// const userOne = new User('Mohit Chouhan', 'mohit@843gmail.com','mohit#9592');
// console.log(userOne);
// console.log(userOne.email);






// ------------------------------------------------------------------------------------------->
// ------------------------------------------------------------------------------------------->

// Lexical Scope And Closing In Javascript ::
// ------------------------------->>

// document.getElementById('orange').addEventListener('click', () => {
//     document.querySelector('body').style.backgroundColor = "Orange"
// })
// document.getElementById('green').addEventListener('click', () => {
//     document.querySelector('body').style.backgroundColor = "green"
// })




// ------------------------------?>
// ------------------------------?>
// document.querySelector('#orange').addEventListener('click', clickHandler('orange'));
// document.querySelector('#green').addEventListener('click', clickHandler('green'));


// function clickHandler(color){
//     // document.querySelector('body').style.backgroundColor = `${color}`

//     return function(){
//         document.querySelector('body').style.backgroundColor = `${color}`
//     }
// }
































































































