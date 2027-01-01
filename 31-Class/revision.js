//  Revised about classes ::


// ----------------------------------------------------------------------------->
// class Parent {

//     constructor(fatherName, MotherName, state, village){
//         this.fatherName = fatherName;
//         this.MotherName = MotherName;
//         this.state = state;
//         this.village = village;
//     }

//     converLarge(){
//         return `Father name is : ${this.fatherName.toUpperCase()}`
//     }

// }


// class Child extends Parent {

//     constructor(fatherName, childName,emailId,courseName){
//         super(fatherName);
//         this.childName = childName;
//         this.emailId = emailId;
//         this.courseName = courseName;
//     }

//     courseBuyer(){
//         return `Course is purchase by ${this.childName}`
//     }

//     childFather(){
//         return `The ${this.childName} is the son of ${this.fatherName}`
//     }

// }


// const userOne = new Child('Partam Mishra','Sourav Mishra', 'sourav@774gmail.com', 'Masters in Computer Application')
// console.log(userOne);
// console.log(userOne.converLarge());
// console.log(userOne.courseBuyer());
// console.log(userOne.childFather());




// ------------------------------------------------------------------------------>

// class User{

//     constructor(username, emailID, state, password){
//         this.username = username;
//         this.emailID = emailID;
//         this.state = state;
//         this.password = password;

//         return this;
//     }

//     encryptPassword(){
//         return `${this.password}boucer#123`
//     }

//     convertLarge(){
//         return `Username is ${this.username.toUpperCase()}`
//     }

//     static createId(){
//         return `User ID is : 83475`
//     }

// }

// const userOne = new User('Mohit Sharma', 'mohit@gmail.com', 'Madhya Pradesh', 4958);
// console.log(userOne);
// console.log(userOne.encryptPassword());
// console.log(userOne.convertLarge());
// console.log(userOne.createId()); // Important : here i doesn't access user ID 









