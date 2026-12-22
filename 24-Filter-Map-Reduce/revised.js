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





// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// =======================================================================================


// reduced()
 
// const myNum = [1,2,3];

// const output = myNum.reduce( (acc, curr) => {
//     console.log(`acc value : ${acc} & curr value : ${curr}`); 
//     return acc + curr;
// }, 0 )

// console.log("Total is :", output);


// --------------------------------------------------->

// const shoppingProducts = [
//   {
//     id: 101,
//     productName: "Laptop",
//     category: "Electronics",
//     brand: "HP",
//     price: 55000,
//     quantity: 2,
//     discount: 10,
//     rating: 4.5,
//     inStock: true,
//     color: "Silver"
//   },
//   {
//     id: 102,
//     productName: "Smartphone",
//     category: "Electronics",
//     brand: "Samsung",
//     price: 30000,
//     quantity: 3,
//     discount: 15,
//     rating: 4.7,
//     inStock: true,
//     color: "Black"
//   },
//   {
//     id: 103,
//     productName: "T-Shirt",
//     category: "Clothing",
//     brand: "Nike",
//     price: 1500,
//     quantity: 5,
//     discount: 20,
//     rating: 4.2,
//     inStock: true,
//     color: "White"
//   },
//   {
//     id: 104,
//     productName: "Shoes",
//     category: "Footwear",
//     brand: "Adidas",
//     price: 4500,
//     quantity: 2,
//     discount: 25,
//     rating: 4.6,
//     inStock: false,
//     color: "Blue"
//   },
//   {
//     id: 105,
//     productName: "Headphones",
//     category: "Electronics",
//     brand: "Sony",
//     price: 3500,
//     quantity: 4,
//     discount: 10,
//     rating: 4.4,
//     inStock: true,
//     color: "Black"
//   },
//   {
//     id: 106,
//     productName: "Jeans",
//     category: "Clothing",
//     brand: "Levis",
//     price: 2500,
//     quantity: 3,
//     discount: 30,
//     rating: 4.1,
//     inStock: true,
//     color: "Blue"
//   },
//   {
//     id: 107,
//     productName: "Watch",
//     category: "Accessories",
//     brand: "Fossil",
//     price: 8000,
//     quantity: 1,
//     discount: 12,
//     rating: 4.8,
//     inStock: true,
//     color: "Brown"
//   },
//   {
//     id: 108,
//     productName: "Backpack",
//     category: "Accessories",
//     brand: "Puma",
//     price: 2200,
//     quantity: 6,
//     discount: 18,
//     rating: 4.3,
//     inStock: false,
//     color: "Black"
//   },
//   {
//     id: 109,
//     productName: "Smart TV",
//     category: "Electronics",
//     brand: "LG",
//     price: 42000,
//     quantity: 2,
//     discount: 20,
//     rating: 4.6,
//     inStock: true,
//     color: "Black"
//   },
//   {
//     id: 110,
//     productName: "Perfume",
//     category: "Beauty",
//     brand: "Dior",
//     price: 6500,
//     quantity: 3,
//     discount: 15,
//     rating: 4.9,
//     inStock: true,
//     color: "Transparent"
//   }
// ];


// const output = shoppingProducts.reduce( (acc , item) => {
//     return acc + item.price;
// } , 0);

// console.log("Total Price is :", output);



















































































