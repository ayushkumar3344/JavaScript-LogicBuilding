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


// const student = {
//     fullName : "Parteek",
//     lastname : "Goyal",
//     age : 17,
// }

// const Address = {
//     village : "Shimla",
//     state : "Himachal Pradesh (H.p)",
//     country : "India"
// }

// const userData = {student, Address}    <---- Its Not a Good Way To Bind It.
// const userData = Object.assign({},student,Address);  // <--- Important  

// const userData = {...student, ...Address}   // Recommended Method ByDevelopers
// console.log("Proper Data is :", userData);


// ------------------------------------------------------------------>

// const persons = [
//   {
//     id: 1,
//     name: "Ayush",
//     age: 22,
//     gender: "Male",
//     city: "Chandigarh",
//     profession: "Developer",
//     salary: 35000,
//     isMarried: false
//   },
//   {
//     id: 2,
//     name: "Rahul",
//     age: 25,
//     gender: "Male",
//     city: "Delhi",
//     profession: "Designer",
//     salary: 45000,
//     isMarried: true
//   },
//   {
//     id: 3,
//     name: "Priya",
//     age: 23,
//     gender: "Female",
//     city: "Mumbai",
//     profession: "Teacher",
//     salary: 30000,
//     isMarried: false
//   },
//   {
//     id: 4,
//     name: "Aman",
//     age: 28,
//     gender: "Male",
//     city: "Mohali",
//     profession: "Developer",
//     salary: 60000,
//     isMarried: true
//   },
//   {
//     id: 5,
//     name: "Neha",
//     age: 26,
//     gender: "Female",
//     city: "Chandigarh",
//     profession: "HR Manager",
//     salary: 50000,
//     isMarried: true
//   },
//   {
//     id: 6,
//     name: "Rohit",
//     age: 21,
//     gender: "Male",
//     city: "Jaipur",
//     profession: "Student",
//     salary: 0,
//     isMarried: false
//   },
//   {
//     id: 7,
//     name: "Simran",
//     age: 24,
//     gender: "Female",
//     city: "Delhi",
//     profession: "Developer",
//     salary: 55000,
//     isMarried: false
//   },
//   {
//     id: 8,
//     name: "Karan",
//     age: 30,
//     gender: "Male",
//     city: "Pune",
//     profession: "Manager",
//     salary: 80000,
//     isMarried: true
//   },
//   {
//     id: 9,
//     name: "Anjali",
//     age: 22,
//     gender: "Female",
//     city: "Mohali",
//     profession: "Student",
//     salary: 0,
//     isMarried: false
//   },
//   {
//     id: 10,
//     name: "Vikas",
//     age: 27,
//     gender: "Male",
//     city: "Mumbai",
//     profession: "Developer",
//     salary: 65000,
//     isMarried: true
//   },
//   {
//     id: 11,
//     name: "Pooja",
//     age: 29,
//     gender: "Female",
//     city: "Jaipur",
//     profession: "Doctor",
//     salary: 90000,
//     isMarried: true
//   },
//   {
//     id: 12,
//     name: "Arjun",
//     age: 23,
//     gender: "Male",
//     city: "Delhi",
//     profession: "Student",
//     salary: 0,
//     isMarried: false
//   },
//   {
//     id: 13,
//     name: "Mehak",
//     age: 25,
//     gender: "Female",
//     city: "Pune",
//     profession: "Designer",
//     salary: 42000,
//     isMarried: false
//   },
//   {
//     id: 14,
//     name: "Sahil",
//     age: 32,
//     gender: "Male",
//     city: "Chandigarh",
//     profession: "Manager",
//     salary: 95000,
//     isMarried: true
//   },
//   {
//     id: 15,
//     name: "Isha",
//     age: 21,
//     gender: "Female",
//     city: "Mumbai",
//     profession: "Student",
//     salary: 0,
//     isMarried: false
//   },
//   {
//     id: 16,
//     name: "Varun",
//     age: 26,
//     gender: "Male",
//     city: "Mohali",
//     profession: "Developer",
//     salary: 70000,
//     isMarried: false
//   },
//   {
//     id: 17,
//     name: "Kavita",
//     age: 31,
//     gender: "Female",
//     city: "Delhi",
//     profession: "Doctor",
//     salary: 85000,
//     isMarried: true
//   },
//   {
//     id: 18,
//     name: "Deepak",
//     age: 24,
//     gender: "Male",
//     city: "Jaipur",
//     profession: "Designer",
//     salary: 40000,
//     isMarried: false
//   },
//   {
//     id: 19,
//     name: "Riya",
//     age: 27,
//     gender: "Female",
//     city: "Pune",
//     profession: "Developer",
//     salary: 75000,
//     isMarried: true
//   },
//   {
//     id: 20,
//     name: "Harsh",
//     age: 29,
//     gender: "Male",
//     city: "Chandigarh",
//     profession: "Manager",
//     salary: 88000,
//     isMarried: false
//   },
// ];


// console.log(persons[10].name);
// console.log(persons[15].profession);

// console.log(tinderUser);
// console.log(Object.keys(persons[10]));
// console.log(Object.values(persons[10]));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(persons[10]));
// console.log(persons[10].hasOwnProperty("name"));

// -----------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------


// Video 3 - Object >>>
// _______________________

// const course = {
//   coursename : "js in hindi",
//   price : 999,
//   courseinstructor : "Ayush",
// }

// console.log(course.courseinstructor);

// Basic Intro of API -->

// {
//   name : "Mohit Sharma"
//   course : "youtubeKing"
//   prize : 8999
//   planExpire : "Feburary"
// }

// [
//   {},
//   {},
//   {},
//   {},
// ]

































































































