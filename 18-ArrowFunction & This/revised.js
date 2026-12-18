// Revising about ArrowFunctions & This Object is Javascript :

// const user = {
//     username : "Vinay Gupta",
//     age : 32,
//     state : "Himachal Pradesh",

//     welcomeMessage : function(){
//         console.log(`${this.username} welcome to our website`);
//         // console.log(this);
//     }
// }

// // user.welcomeMessage()
// // user.username = "Vishal Thakur"
// // user.welcomeMessage()

// console.log(this);


// ------------------------------> Array Function Discussion :


// 1---> First Way to Create Functions :
// function chai(){
//     console.log(this);
// }

// chai()


// 2---> Second way to create functions :
// const chai = function(){
//     let userName = "Ayush Bhai";
//     console.log(this);
// }

// chai()


// 3---> Third way to create functions :
// const chai = () => {
//     let userName = "Ayush Kumar";
//     console.log(this);
// }

// chai()


// const mySum = (num1,num2) => {
//     return num1 + num2;
// }

// const output = mySum(458,836);
// console.log("Output is :", output);


// ----------------> (IIFE) Immediately Invoke Function Method

// function chai(){
//     console.log("DB CONNECTER");
// }

// chai();

// (function chai(){
//     console.log("DB CONNECTED");
// })();

// ( (name = "Aayush Bhai") => {
//     console.log("DB CONNECED TWO", name);
// } )()





















































































