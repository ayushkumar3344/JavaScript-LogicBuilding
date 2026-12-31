// Revision ::

// --- First Way ;;
// function createUser(username, age, emailID, password){
//     this.username = username;
//     this.age = age;
//     this.emailID = emailID;
//     this.password = password

//     return this
// }

// const userOne = new createUser("Ayush Thakur", 24, 'kumarayush8117@gmail.com', 'ayush@176076');
// const userTwo = new createUser('Sourav Sahu', 31, 'heysourav@gmail.com', 'sou772@hhd');
// console.table([userOne,userTwo])
// console.log(userOne,userTwo);



// Second Way ;;
// function setUsername(username){
//     console.log('called');
//     this.username = username;
// }



// function createUser(username, age, emailID, password){
//     setUsername.call(this, username)
//     this.age = age;
//     this.emailID = emailID;
//     this.password = password

//     return this
// }

// const userOne = new createUser("Ayush Thakur", 24, 'kumarayush8117@gmail.com', 'ayush@176076');
// const userTwo = new createUser('Sourav Sahu', 31, 'heysourav@gmail.com', 'sou772@hhd');
// console.log(userOne, userTwo);













































































































