// Revise Objects in JavaScript :


// Objects Part One Complete --------->
// ----------------------------------->



// Object Literals -->

// const jsUser = {
//     name : "Ayush Kuamr",
//     age : 22,
//     location : "Hyderabaad",
//     email : "kumarayush8117@gmail.com",
//     isLoggedIn : false,
//     lastLoginDays : ["Monday","Saturday"],
// }

// // console.log("My OBject Is :", jsUser);
// jsUser.name = "Gopal Mishra"
// jsUser.age = 40
// jsUser.email = "gopal88@gmail.com"

// // Object.freeze(jsUser);   <------------------ Freeze Method of Object

// jsUser.name = "Piyush Yogi"
// jsUser.age = 34
// jsUser.email = "piyush@334@gmail.com"

// // console.log("Object after using Frreze Method is :", jsUser);

// jsUser.greeting = function(){
//     console.log("Hello JS User");
// }

// jsUser.greetingTwo = function(){
//     console.log(`Hello JS User ${this.name}`);
// }

// console.log(jsUser.greeting());
// console.log(jsUser.greetingTwo());



// ------------------------------------------------------------------>

// #Objecs Video 2 -->
// ----------------------

// const tinderUser = new Object();
const tinderUser = {};

tinderUser.id = "78256";
tinderUser.name = "Vishal Mishra";
tinderUser.isLoggedIn = false;

// console.log("Object is :", tinderUser);

const regularUser = {
    email : "sofi67@gmail.com",
    employees : {
        user1 : {
            firstName : "Vinod",
            lastName : "khanna",
        },
        user2 : {
            firstName : "Keshav",
            lastName : "Chaturvedi",
        },
    },
}

// console.log(regularUser.employees.user2.firstName); 


const student = {
    fullName : "Parteek",
    lastname : "Goyal",
    age : 17,
}

const Address = {
    village : "Shimla",
    state : "Himachal Pradesh (H.p)",
    country : "India"
}

// const userData = {student, Address}    <---- Its Not a Good Way To Bind It.
// const userData = Object.assign({},student,Address);  // <--- Important  

const userData = {...student, ...Address}   // Recommended Method ByDevelopers
// console.log("Proper Data is :", userData);








































































































