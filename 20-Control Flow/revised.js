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

const month = Number(prompt("Enter Any Number Here :"))

switch(month){
    case 1 : console.log("January");
    break;
    case 2 : console.log("Feburary");
    break;
    case 3 : console.log("March");
    break;
    case 4 : console.log("April");
    break;
    case 5 : console.log("May");
    break;
    case 6 : console.log("June");
    break;
    case 7 : console.log("July");
    break;
    case 8 : console.log("August");
    break;
    case 9 : console.log("September");
    break;
    case 10 : console.log("October");
    break;
    case 11 : console.log("November");
    break;
    case 12 : console.log("December");
    break;
    default : console.log("No Valid Season");
    break;
}





















