// Re-revice Function :


// --------> (1)

// function myName(){
//     console.log("A");
//     console.log("y");
//     console.log("u");
//     console.log("s");
//     console.log("h");
// }

// myName();

// --------> (2)

// function mySum(num1, num2){
//     console.log(num1 + num2);
// }

// mySum(44,34);

// --------> (3)

// function mySum(num1, num2){
//     return num1 * num2;
// }

// const result = mySum(45,25);
// console.log("Result is :", result);

// --------> (4)

// function userLoginMessage(username,password){
//     return `${username} Just LoggedIn 
//     Or His Password is ${password}`
// }

// const result = userLoginMessage("Ayush Kumar","ayush@8547");
// console.log("Login Data :", result);

// ---------> (5)

// function userLoginMessage(username,password){
//     if(username === undefined){
//         console.log("Please Enter the UserName");
//     } else if(password === undefined){
//         console.log("Please enter the password");
//     } else{
//         console.log("Everything Good");
//     }
//     return `${username} Just LoggedIn 
//     Or His Password is ${password}`
// }

// // const result = userLoginMessage("Ayush Kumar","ayush@8547");
// // console.log("Login Data :", result);

// const result = userLoginMessage("Ayush","dje99")
// console.log("Login Data :", result);

// ---------> (6)

// function userLoginMessage(username = "Vinod Khanna"){
//     if(!username){
//         console.log("Please Enter the UserName");
//     }
//     return `${username} Just LoggedIn`
// }

// const result = userLoginMessage()
// console.log("Login Data :", result);




// Functions Video (2) -->
// ----------------------

// Title is :- Functions with Object and Array.

// First Case Study :
// function calculateCartShopping(...amount1){
//     return amount1;
// }

// const result = calculateCartShopping(495,783,305,589,842);
// console.log("The Final Output is :", result);


// Second Case Study :
// function calculateCartShopping(val1,val2, ...amount1){
//     return amount1;
// }

// const result = calculateCartShopping(495,783,305,589,842);
// console.log("The Final Output is :", result);



// Objects with Functions :


// ------------------
// const user = {
//     username : "Rohit Kumar Yadav",
//     itemPrice : 4999,
// }

// function handleObject(anyObject){
//     return `User name is ${anyObject.username} and Item Price is ${anyObject.itemPrice}`
// }

// const resultData = handleObject(user);
// console.log("User Data :", resultData);


// Array with Functions :


// -------------------
// const myNum = [452,983,592,620,739];

// function handleArray(getArray){
//     return getArray[3];
// }

// const result = handleArray(myNum);
// console.log("Third Index value is :", result);











































