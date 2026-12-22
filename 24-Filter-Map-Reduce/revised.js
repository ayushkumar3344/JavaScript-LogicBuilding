// Revision Start ::

// const coding = ['JavaScript', 'Python', 'Java', 'Ruby', 'React Native', 'Node', 'C++'];

// coding.forEach( (item) => {
//     console.log(item);
// } )

//  ----> ForEach Loop is not return any data :


// =================
// Filter Method ::

// const myNum = [ 1,2,3,4,5,6,7,8,9,10];

// const output = myNum.filter( (num) => {
//     return num > 4;
// })
// console.log("Number Greater Than 4 Are :", output);

// ----->
// But if i try to solve it using ForEach Loop - Lets Try ::

// let newArr = []

// myNum.forEach( (num) => {
//     if(num > 4){
//         newArr.push(num);
//     }
// })

// console.log(newArr);

// --------------->
// Lets Use Filter Method Using Example are as ::

// const books = [
//   {
//     id: 1,
//     title: "The Alchemist",
//     author: "Paulo Coelho",
//     price: 299,
//     pages: 208,
//     category: "Fiction",
//     rating: 4.5,
//     inStock: true
//   },
//   {
//     id: 2,
//     title: "Atomic Habits",
//     author: "James Clear",
//     price: 450,
//     pages: 320,
//     category: "Self-Help",
//     rating: 4.8,
//     inStock: true
//   },
//   {
//     id: 3,
//     title: "Rich Dad Poor Dad",
//     author: "Robert Kiyosaki",
//     price: 350,
//     pages: 336,
//     category: "Finance",
//     rating: 4.6,
//     inStock: false
//   },
//   {
//     id: 4,
//     title: "The Psychology of Money",
//     author: "Morgan Housel",
//     price: 399,
//     pages: 256,
//     category: "Finance",
//     rating: 4.7,
//     inStock: true
//   },
//   {
//     id: 5,
//     title: "Ikigai",
//     author: "Hector Garcia",
//     price: 250,
//     pages: 194,
//     category: "Self-Help",
//     rating: 4.3,
//     inStock: true
//   },
//   {
//     id: 6,
//     title: "Deep Work",
//     author: "Cal Newport",
//     price: 499,
//     pages: 304,
//     category: "Productivity",
//     rating: 4.6,
//     inStock: false
//   },
//   {
//     id: 7,
//     title: "1984",
//     author: "George Orwell",
//     price: 299,
//     pages: 328,
//     category: "Fiction",
//     rating: 4.4,
//     inStock: true
//   },
//   {
//     id: 8,
//     title: "Think and Grow Rich",
//     author: "Napoleon Hill",
//     price: 199,
//     pages: 238,
//     category: "Self-Help",
//     rating: 4.2,
//     inStock: true
//   },
//   {
//     id: 9,
//     title: "The Lean Startup",
//     author: "Eric Ries",
//     price: 550,
//     pages: 336,
//     category: "Business",
//     rating: 4.5,
//     inStock: false
//   },
//   {
//     id: 10,
//     title: "Wings of Fire",
//     author: "A.P.J. Abdul Kalam",
//     price: 280,
//     pages: 180,
//     category: "Biography",
//     rating: 4.8,
//     inStock: true
//   }
// ];


// let findBooks = books.filter( (book) => {
//     return book.pages >= 300;
// })

// console.log("My Books Are :", findBooks);



// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// =======================================================================================


// Map() 

// const myNumbers = [0,1,2,3,4,5,6,7,8,9,10];

// const output = myNumbers.map((num) => {
//     return num + 10;
// })
// console.log("New Array is :", output);

// Chaining Using map or Filter -->

// const myNumbers = [0,1,2,3,4,5,6,7,8,9,10];
// const output = myNumbers
// .map( (num) => {
//     return num + 20;
// })
// .map( (num) => {
//     return num * 3;
// })
// .map( (num) => {
//     return num.toFixed(2);
// })
// .filter( (num) => {
//     return num > 80
// })

// console.log("New Array Is :", output);































































































