// Revising Control Flow :

// if Statement :

// Comparison Operators :
// >, <, >=, <=, ==, !=, ===, !===

// if(2 != 3){
//     console.log("Executed");
// }

// -->
// const temperature = 41;

// if(temperature < 50){
//     console.log("less then 50");
// }

// -->
// const score = 150;

// if(score > 100){
//     const power = "fly";
//     console.log(`Power is : ${power}`);
// }


// ------------>
// const balance = 5430;

// if(balance < 500){
//     console.log("Less than 500");
// } else if( balance < 700){
//     console.log("Less than 700");
// } else if( balance < 1000){
//     console.log("Less than 1000");
// } else if(balance == 1000){
//     console.log("Cureent balance 1000");
// } else {
//     console.log(`Current Balance : ${balance}`);
// }


// const userLoggedeIn = true;
// const debitCard = true;
// const loggedInFromGoogle = false;
// const loggedInFromEmail = true;

// if(userLoggedeIn && debitCard){
//     console.log("Eligile For Shopping");
// }

// if(loggedInFromGoogle || loggedInFromEmail){
//     console.log("User LoggedIn");
// }




// ------------------------------------------------------------------------------------->
// #SWITCH CASE IN JAVASCRIPT ::

// const month = Number(prompt("Enter Any Number Here :"))

// switch(month){
//     case 1 : console.log("January");
//     break;
//     case 2 : console.log("Feburary");
//     break;
//     case 3 : console.log("March");
//     break;
//     case 4 : console.log("April");
//     break;
//     case 5 : console.log("May");
//     break;
//     case 6 : console.log("June");
//     break;
//     case 7 : console.log("July");
//     break;
//     case 8 : console.log("August");
//     break;
//     case 9 : console.log("September");
//     break;
//     case 10 : console.log("October");
//     break;
//     case 11 : console.log("November");
//     break;
//     case 12 : console.log("December");
//     break;
//     default : console.log("No Valid Season");
//     break;
// }




//  ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// : #TRUTHY AND FALSEY IN JAVASCRIPTV :

// const userEmail = [];

// if(userEmail){
//     console.log("We got user Email");
// } else {
//     console.log("Sorry, User Email Not Found");
// }


// Important Notes ::::::::::::::::::::::::::::::::

// ___________________________

// Falsy Values :

// false
// 0
// -0
// BigInt 0n
// ""
// null
// undefined
// NaN

// ____________________________

// Truthy Values :

// "0"  // <-- if 0 is inside the String its will be converted into Truthy Value
// "false" // <-- if false is inside the String its will be converted into Truthy Value
// " " // <-- if you see a space inside the string it will be the true value
// []
// {}
// function(){} // <-- Emplty Functin is also a truthy value

// ____________________________________________________________





// ---------------- its the one way to find your array is Emply or Not :
// if(userEmail.length === 0){
//     console.log("Yes its Empty Array");
// }

// ---------------- its the one way to find your Object is Empty or Not :

// const studentData = {};

// if(Object.keys(studentData).length === 0){
//     console.log("Its Empty Object");
// }



// Nullish Coalescing Operator (??) :
// +++++++++++++++++++++++++++++++++++

// Here main focus on Null or Undefined ::

// let val1;
// // val1 = 45 ?? 67;
// // val1 = null ?? 50;
// // val1 = undefined ?? 83;
// val1 = null ?? 45 ?? 29 ?? 100 ?? undefined
// console.log("Value is :", val1);



// Ternanry Operator (??) :
// +++++++++++++++++++++++++++++++++++

// condition ? true : false

// -------------------------------------------------
// const userAge = 43;
// const output = userAge >= 18 ? "You can Vote" : "Yor are Underage , Vote Next Time"
// console.log("Ouput Message is :", output);

// -------------------------------------------------
// const icecreamPrice = 250;
// const output = icecreamPrice >= 100 ? "Out of Budget" : "Yes it in Budget"
// console.log("Final Answer is :", output);





































































