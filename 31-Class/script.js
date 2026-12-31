// ----> Classes 


// --------------------------------------------------> 1st Explanation
// class User{

//     constructor(username, age, email, password){
//         this.username = username;
//         this.age = age;
//         this.email = email;
//         this.password = password;
//     }

//     encryptPassword(){
//         return `bouncer${this.password}`
//     }

//     nameConvertor(){
//         return `${this.username.toUpperCase()}`
//     }

// }

// const userOne = new User('Ayush Thakur', 25, 'kumarayush8117@gmail.com', 'vinod');
// console.log(userOne.encryptPassword());
// console.log(userOne.nameConvertor());



// --------------------------------------------------> 2st Explanation

// class User {

//     constructor(username){
//         this.username = username;
//     }

//     logMe(){
//         console.log(`Username is ${this.username}`);
//     }

// }


// class teacher extends User {

//     constructor(username, email, age){
//         super(username);
//         this.email = email;
//         this.age = age;
//     }

//     addCourse(){
//         return `A Course was added by ${this.username}`
//     }

// }


// const userOne = new teacher("Gourav Mishra", 'heragoourav@44gmail.com', 35);
// // console.log(userOne.addCourse());
// const userTwo = new User('Sneha Mehra');
// console.log(userTwo.logMe());

// console.log(userOne instanceof User);




// ----------------------------------------------------------------------------------->
// Static Props in Class ------------------------------------------------------------->


// class User {

//     constructor(username){
//         this.username = username;
//     }

//     logMe(){
//         console.log(`Username is ${this.username}`);
//     }

//     static createID(){
//         return `123@secure`
//     }

// }

// class teacher extends User {

//     constructor(username, email, state){
//         super(username);
//         this.email = email;
//         this.state = state;
//     }

//     convertLarge(){
//         return ` User name is ${this.username.toUpperCase()}`
//     }

// }

// const userOne = new teacher('Rohan Chouhan', 'chouhan334@gmail.com', 'Himachal Pradesh');
// console.log(userOne);
// console.log(userOne.convertLarge());



// const userOne = new User('Ayush Mishra');
// console.log(userOne);
// userOne.logMe();
// console.log(userOne.createID());



// --------------------------------------------------------------------------------->
// Bind Method in javascript ::


























































































