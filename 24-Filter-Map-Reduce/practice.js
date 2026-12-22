// Problem Solving Tasks ---->

// 🟢 Beginner — 1–15

// Q1 : Given an array of numbers, use filter() to return only the even numbers.
// Sol :
// const myArray = [10, 15, 20, 25, 30, 35];

// const result = myArray.filter((num) => {
//     return num % 2 === 0;
// })

// console.log(result);


// Q2 : Use filter() to return only numbers greater than 50.
// Sol :
// const myNumbers = [56,77,22,45,86,34,95];

// const output = myNumbers.filter((num) => {
//     return num >= 50;
// })

// console.log("Output is :", output);


// Q3 : Use filter() to return only positive numbers from an array.
// Sol :
// const myNumbers = [56,77,-22,45,-86,34,-95];

// const output = myNumbers.filter((num) => {
//     return num > 0 
// })

// console.log(output);


// Q4 : Given an array of names, use filter() to return names having more than 5 characters.
// Sol :
// const names = ["Ayush", "Shva", "Goya", "Ravinder", "RaviKaran", "Shiwali"];

// const output = names.filter((user) => {
//     return user.length > 5;
// })

// console.log("Output is :", output);


// Q5 : Use filter() to return numbers between 10 and 50.
// Sol :
// const myNumbers = [5, 10, 15, 25, 50, 60, 75];

// const output = myNumbers.filter((num) => {
//     return num >= 10 && num <= 50
// })

// console.log("Output is :", output);


// Q6 : Given an array of numbers, use map() to create a new array containing their squares.
// // Sol :
// const myNumbers = [5, 10, 15, 25, 50, 60, 75];

// const newArray = myNumbers.map((num) => {
//     return num * num;
// })

// console.log("New Array is :", newArray);


// Q7 : Use map() to double every number in an array.
// // Sol :
// const myNumbers = [5, 10, 15, 25, 50, 60, 75];

// const newArray = myNumbers.map((num) => {
//     return num * 2;
// })

// console.log("New Array is :", newArray);


// Q8 : Given an array of names, use map() to convert every name to uppercase.
// // Sol :
// const names = ["rahul", "sourabh", "gagan", "ravinder", "mohit", "karan", "vinod"];

// const newArray = names.map((user) => {
//     return user.toUpperCase();
// })

// console.log("New Array is :", newArray);


// Q9 : Use map() to add 10 to every number.
// // Sol :
// const myNumbers = [5, 10, 15, 25, 50, 60, 75];

// const output = myNumbers.map((num) => {
//     return num + 10;
// })

// console.log("New Array is :", output);


// Q10 : Given an array of prices, use map() to add 18% GST to every price.
// // Sol :
// const prices = [3000,5830,2330,5848,3849,2994];
// let discount = 18;

// const finalprize = prices.map((amount) => {
//     return amount + (amount * 18 / 100);
// })

// console.log("Final Prizea are :", finalprize);


// Q11 : Use reduce() to find the sum of all numbers in an array.
// // Sol :
// const myArray = [0,1,2,3,4,5,6,7,8,9,10];

// const output = myArray.reduce((acc,curr) => {
//     return acc + curr;
// },0)

// console.log("Output is :", output);


// Q12 : Use reduce() to find the product of all numbers.
// // Sol :
// const myArray = [2,3,4,5,6,7,8,9,10];

// const output = myArray.reduce((acc,curr) => { 
//     console.log(`Value of ${acc} or current num is ${curr}`);
//     return acc * curr
// }, 2)

// console.log(output)


// Q13 : Use reduce() to find the largest number in an array.
// // Sol :
// const numbers = [23,76,93,64,84,33,56];

// const output = numbers.reduce((acc,currentVal) => {
//     if(currentVal > acc){
//         return currentVal;
//     }
//     return acc;
// })

// console.log(`Largest Number is : ${output}`);


// Q14 : Use reduce() to find the smallest number in an array.
// // Sol :
// const numbers = [23,76,93,64,84,33,56];

// const output = numbers.reduce((total,num) => {
//     if(num < total){
//         return num;
//     }
//     return total;
// })

// console.log("Smallest Value is :", output);


// Q15 : Use reduce() to count how many numbers are even.
// // Sol :
// const myArray = [23,76,93,64,84,33,56];

// const output = myArray.reduce((acc,curr) => {
//     if(curr % 2 === 0){
//         return acc + 1;
//     }
//     return acc;
// }, 0)

// console.log(output);





// 🟡 Intermediate — 16–30


// Q16 : Given [10, 15, 20, 25, 30, 35], use filter() to get numbers divisible by 5.
// // Sol :
// const myNum = [10, 15, 20, 25, 30, 35];

// const output = myNum.filter((num) => {
//     return num % 5 === 0;
// })

// console.log("Numbers are that devide by 5 are :", output);


// Q17 : Given an array of names, filter names that start with "A".
// // Sol :
// const names = ["Rahul", "Abhiiyush" , "Ayush", "Gourav", "Aryan", "Shiwali"];

// const output = names.filter((user) => {
//     return user.startsWith('A');
// })

// console.log("All Names Start With A are :", output);


// Q18 : Given an array of strings, filter strings that contain the letter "a".
// // Sol :
// const names = ["Rahul", "Jyoti" , "Khushi", "Gourav", "Aryan", "Shiwali"];

// const output = names.filter((user) => {
//     return user.includes('a');
// })

// console.log("The array of Names that Includes a Are :", output);


// Q19 : Given an array of numbers, filter numbers that are odd and greater than 20.
// // Sol :
// const myNumbers = [23,76,93,64,84,33,56];

// const output = myNumbers.filter((num) => {
//     return num % 2 !== 0 && num > 20;
// })

// console.log("Ouput Array Values is :", output);


// Q20 : Given an array of ages, filter people who are 18 or older.
// // Sol :
// const ages = [45,23,11,69,6,66,17,63];

// const output = ages.filter((age) => {
//     return age >= 18 ;
// })

// console.log("Ouput is :", output);


// Q21 : Given an array of numbers, use map() to convert every number into its cube
// // Sol :
// const numbers = [45,24,83,58,38,54,84,97];

// const output = numbers.map((num) => {
//     return num * num * num;
// })

// console.log("New Arrayy is :", output);


// Q22 : Given an array of names, use map() to create "Hello, Name" for each name.
// // Sol :
// const names = ['Rahul', 'Sourabh', 'Goutam', 'Jaggu', 'Vinod', 'Sahil', 'Krishna'];

// const output = names.map((user) => {
//     return console.log("Hello,", user);
    
// })

// console.log(output);


// Q23 : Given an array of prices, use map() to apply a 20% discount.
// // Sol :
// const prices = [499,300,550,246,600,785];

// const output = prices.map((amount) => {
//     return amount - (amount * 20 / 100);
// })

// console.log("New array with Add 20% Discount Coupon :", output);


// Q24 : Given an array of numbers, use map() to convert each number into an object 
// like { number: 5, square: 25 }.
// // Sol :
// const numbers = [45,83,69,93,54,33,70];

// const output = numbers.map((num,index) => ({
//     number : num,
//     square : num * num,
// }))

// console.log(output);


// Q26 : Given an array of numbers, use reduce() to calculate their average.
// // Sol :
// const numbers = [44,87,35,93,64,63,59];

// const total = numbers.reduce((acc, curr) => {
//     return acc + curr;
// })

// let average = total / numbers.length;
// console.log("Average is :", average.toFixed(2));



// ---------> This Example Is Performed by My Own Login <--------
// const myNumbers = [56,73,93,44,20,54];

// let result = myNumbers.reduce(findMax);

// console.log("Result is :", result);

// function findMax(accumulator ,element){
//     return Math.max(accumulator ,element)
// }



// --------------------------------------------------->

// 🔵 Arrays of Objects — 31–40

// Use This Data For All Questions ---------------------------------->
// const users = [
//     { name: "Ayush", age: 22, city: "Chandigarh", salary: 30000 },
//     { name: "Rahul", age: 17, city: "Delhi", salary: 20000 },
//     { name: "Priya", age: 25, city: "Mumbai", salary: 45000 },
//     { name: "Neha", age: 19, city: "Chandigarh", salary: 35000 },
//     { name: "Aman", age: 16, city: "Delhi", salary: 15000 }
// ];



// Q1 : Use filter() to get users whose age is 18 or above.
// // Sol :
// const users = [
//     { name: "Ayush", age: 22, city: "Chandigarh", salary: 30000 },
//     { name: "Rahul", age: 17, city: "Delhi", salary: 20000 },
//     { name: "Priya", age: 25, city: "Mumbai", salary: 45000 },
//     { name: "Neha", age: 19, city: "Chandigarh", salary: 35000 },
//     { name: "Aman", age: 16, city: "Delhi", salary: 15000 }
// ];

// const response = users.filter( (data) => {
//     return data.age >= 18;
// })

// console.log("New Data Array is :", response);


// Q2 : Use filter() to get users who live in Chandigarh.
// // Sol :
// const users = [
//     { name: "Ayush", age: 22, city: "Chandigarh", salary: 30000 },
//     { name: "Rahul", age: 17, city: "Delhi", salary: 20000 },
//     { name: "Priya", age: 25, city: "Mumbai", salary: 45000 },
//     { name: "Neha", age: 19, city: "Chandigarh", salary: 35000 },
//     { name: "Aman", age: 16, city: "Delhi", salary: 15000 }
// ];

// const response = users.filter( (data) => {
//     return data.city === "Chandigarh";
// })

// console.log("There People record they live in chandigarh Right Now :", response);


// Q3 : Use filter() to get users whose salary is greater than ₹30,000.
// // Sol :
// const users = [
//     { name: "Ayush", age: 22, city: "Chandigarh", salary: 30000 },
//     { name: "Rahul", age: 17, city: "Delhi", salary: 20000 },
//     { name: "Priya", age: 25, city: "Mumbai", salary: 45000 },
//     { name: "Neha", age: 19, city: "Chandigarh", salary: 35000 },
//     { name: "Aman", age: 16, city: "Delhi", salary: 15000 }
// ];

// const result = users.filter((data) => {
//     return data.salary > 30000;
// })

// console.log("Record Find :", result);


// Q4 : Use map() to create an array containing only the names.
// // Sol :
// const users = [
//     { name: "Ayush", age: 22, city: "Chandigarh", salary: 30000 },
//     { name: "Rahul", age: 17, city: "Delhi", salary: 20000 },
//     { name: "Priya", age: 25, city: "Mumbai", salary: 45000 },
//     { name: "Neha", age: 19, city: "Chandigarh", salary: 35000 },
//     { name: "Aman", age: 16, city: "Delhi", salary: 15000 }
// ];


// const response = users.map((data) => {
//     return data.name
// })

// console.log("New Array is :", response);


// Q5 : Use map() to create an array containing only the salaries.
// // Sol :
// const users = [
//     { name: "Ayush", age: 22, city: "Chandigarh", salary: 30000 },
//     { name: "Rahul", age: 17, city: "Delhi", salary: 20000 },
//     { name: "Priya", age: 25, city: "Mumbai", salary: 45000 },
//     { name: "Neha", age: 19, city: "Chandigarh", salary: 35000 },
//     { name: "Aman", age: 16, city: "Delhi", salary: 15000 }
// ];

// const response = users.map((data) => {
//     return data.salary;
// });

// console.log("Salaries are :", response);


// Q6 : Use map() to create objects containing only name and city.
// // Sol :
// const users = [
//     { name: "Ayush", age: 22, city: "Chandigarh", salary: 30000 },
//     { name: "Rahul", age: 17, city: "Delhi", salary: 20000 },
//     { name: "Priya", age: 25, city: "Mumbai", salary: 45000 },
//     { name: "Neha", age: 19, city: "Chandigarh", salary: 35000 },
//     { name: "Aman", age: 16, city: "Delhi", salary: 15000 }
// ];

// const response = users.map((user) => {
//     return {
//         name : user.name,
//         city : user.city,
//     }
// })

// console.log(response);


// --------------> Chain Logic Implementation <-------------------

// Q1 : Use filter() + map() to get the names of users aged 18 or above.
// // Sol :
// const users = [
//     { name: "Ayush", age: 22, city: "Chandigarh", salary: 30000 },
//     { name: "Rahul", age: 17, city: "Delhi", salary: 20000 },
//     { name: "Priya", age: 25, city: "Mumbai", salary: 45000 },
//     { name: "Neha", age: 19, city: "Chandigarh", salary: 35000 },
//     { name: "Aman", age: 16, city: "Delhi", salary: 15000 }
// ];

// let total = 0;

// const result = users
// .filter((user) => {
//     return user.age >= 18;
// })
// .map((user) => {
//     return user.name
// })

// console.log("Total Salary is :", result);



// --------------------------------> Final Tasks 
// 🔴 Challenging — 41–50

// This Is the array format syntax of these all Problem Solving Questions --->
// -------------------------------------------------------------------------->
// const products = [
//     { name: "Laptop", price: 60000, category: "Electronics", stock: 5 },
//     { name: "Phone", price: 30000, category: "Electronics", stock: 10 },
//     { name: "Shirt", price: 1500, category: "Clothing", stock: 20 },
//     { name: "Shoes", price: 3000, category: "Clothing", stock: 0 },
//     { name: "Watch", price: 5000, category: "Accessories", stock: 8 }
// ];



// Q1 : Use filter() to get products that are in stock.
// // Sol :
// const products = [
//     { name: "Laptop", price: 60000, category: "Electronics", stock: 5 },
//     { name: "Phone", price: 30000, category: "Electronics", stock: 10 },
//     { name: "Shirt", price: 1500, category: "Clothing", stock: 20 },
//     { name: "Shoes", price: 3000, category: "Clothing", stock: 0 },
//     { name: "Watch", price: 5000, category: "Accessories", stock: 8 }
// ];


// const result = products.filter((item) => {
//     return item.stock > 0;
// })

// console.log("These Stocks Are :", result);


// Q2 : Use filter() to get products costing more than ₹5,000.
// // Sol :
// const products = [
//     { name: "Laptop", price: 60000, category: "Electronics", stock: 5 },
//     { name: "Phone", price: 30000, category: "Electronics", stock: 10 },
//     { name: "Shirt", price: 1500, category: "Clothing", stock: 20 },
//     { name: "Shoes", price: 3000, category: "Clothing", stock: 0 },
//     { name: "Watch", price: 5000, category: "Accessories", stock: 8 }
// ];

// const result = products.filter((item) => {
//     return item.price > 5000;
// })

// console.log("Items That Cost More Than 5000 Are :", result);


// Q3 : Use filter() + map() to get the names of all Electronics products.
// // Sol :
// const products = [
//     { name: "Laptop", price: 60000, category: "Electronics", stock: 5 },
//     { name: "Phone", price: 30000, category: "Electronics", stock: 10 },
//     { name: "Shirt", price: 1500, category: "Clothing", stock: 20 },
//     { name: "Shoes", price: 3000, category: "Clothing", stock: 0 },
//     { name: "Watch", price: 5000, category: "Accessories", stock: 8 }
// ];

// const result = products
// .filter((item) => {
//     return item.category === 'Electronics';
// })
// .map((item) => {
//     return item.name;
// })

// console.log(result);


// Q4 : Use filter() + map() to get the names of products that are in stock and cost more than ₹2,000.
// // Sol :
// const products = [
//     { name: "Laptop", price: 60000, category: "Electronics", stock: 5 },
//     { name: "Phone", price: 30000, category: "Electronics", stock: 10 },
//     { name: "Shirt", price: 1500, category: "Clothing", stock: 20 },
//     { name: "Shoes", price: 3000, category: "Clothing", stock: 0 },
//     { name: "Watch", price: 5000, category: "Accessories", stock: 8 }
// ];

// const result = products
// .filter( (product) => {
//     return product.stock > 2 && product.price > 2000
// })
// .map((product) => {
//     return product.name
// })

// console.log("New Array is :", result);


// Q5 : Use map() to create a new array where every product has a 10% discounted price.
// // Sol :
// const products = [
//     { name: "Laptop", price: 60000, category: "Electronics", stock: 5 },
//     { name: "Phone", price: 30000, category: "Electronics", stock: 10 },
//     { name: "Shirt", price: 1500, category: "Clothing", stock: 20 },
//     { name: "Shoes", price: 3000, category: "Clothing", stock: 0 },
//     { name: "Watch", price: 5000, category: "Accessories", stock: 8 }
// ];

// const result = products.map((product) => {
//     return product.price - (product.price * 10 / 100)
// })

// console.log("Result is :", result);





// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// ----------------->>  Filter Method Problem Solving Examples :::


// Level 1: Basic Questions


// 1. Filter Even Numbers
// Create an array of numbers and use filter() to get only even numbers.
// Sol :
// const myArray = [ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];

// const output = myArray.filter( (num) => {
//     return num % 2 == 0
// })

// console.log("Even numbers are :", output);


// 2. Filter Odd Numbers
// Get all odd numbers from the given array.
// Sol :
// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// const output = numbers.filter( (num) => {
//     return num % 2 !== 0
// })

// console.log("ODD Numbers are :", output);


// 3. Filter Numbers Greater Than 50
// Get all numbers greater than 50.
// Sol :
// let numbers = [10, 55, 30, 80, 45, 100, 65];
// const output = numbers.filter((num) => {
//     return num > 50;
// })

// console.log("Numbers Greater than 5 Are", output);


// 4. Filter Numbers Less Than 100
// Get all numbers smaller than 100.
// Sol :
// let numbers = [50, 120, 80, 200, 90, 150];
// const output = numbers.filter((num) => {
//     return num < 100;
// })
// console.log("Numbers Less Than 100 Are", output);


// 5. Filter Positive Numbers
// Get only positive numbers from the array.
// Sol :
// let numbers = [-10, 20, -30, 40, 0, 50];
// const output = numbers.filter((num) => {
//     return num > 0
// })
// console.log("Positive Numbers Are ;", output);


// Level 2: String-Based Questions

// 6. Filter Names Starting With A
// Get all names that start with the letter A.
// Sol :
// let names = ["Ayush", "Rahul", "Aman", "Rohit", "Ankit"];
// const output = names.filter((word) => {
//     return word.startsWith('A')
// })
// console.log("First Letter Start with A are :", output);


// 7. Filter Names With More Than 5 Characters
// Sol :
// let names = ["Ram", "Ayush", "Rahul", "Alexander", "John"];
// const output = names.filter((name) => {
//     return name.length > 5
// })
// console.log("Names Character Less Than 5 Are :", output);


// 8. Filter Words Containing the Letter 'a'
// Sol :
// let words = ["apple", "mango", "grapes", "kiwi", "orange"];
// const output = words.filter((find) => {
//     return find.includes('a')
// })
// console.log("The fruits that include A are :", output);


// 9. Filter Students Who Passed
// Get students who scored 40 or more marks.
// Sol :
// let marks = [25, 45, 60, 30, 80, 35, 90];
// const output = marks.filter((num) => {
//     return num > 40
// })

// console.log("Passed Student Numbers Are :", output);


// 10. Filter Products Below ₹1000
// Sol :
// let prices = [500, 1500, 800, 2000, 999, 300];
// const output = prices.filter((num) => {
//     return num <= 1000;
// })
// console.log("Less Prices Are :", output);


// Level 3: Array of Objects

// 11. Filter Students Above 18.
// Sol :
// let students = [
//     { name: "Ayush", age: 22 },
//     { name: "Rahul", age: 17 },
//     { name: "Aman", age: 20 },
//     { name: "Rohit", age: 16 }
// ];
// const output = students.filter( (data) => {
//     return data.age > 18 
// })

// console.log("Above Than 18 Are ;", output);

// 12. Filter Employees With Salary Above 30000
// Sol :
// let employees = [
//     { name: "Aman", salary: 25000 },
//     { name: "Rahul", salary: 40000 },
//     { name: "Ayush", salary: 50000 },
//     { name: "Rohit", salary: 20000 }
// ];

// const output = employees.filter( (data) => {
//     return data.salary > 30000;
// })
// console.log("Higher Salary Are :", output);

// 13. Filter Available Products
// Get products where inStock is true.
// Sol :
// let products = [
//     { name: "Laptop", inStock: true },
//     { name: "Mobile", inStock: false },
//     { name: "Keyboard", inStock: true },
//     { name: "Mouse", inStock: false }
// ];

// const output = products.filter( (detail) => {
//     return detail.inStock == true;
// })
// console.log("Present Data is :", output);

// 14. Filter Students Who Scored Above 75
// Sol :
// let students = [
//     { name: "Ayush", marks: 85 },
//     { name: "Rahul", marks: 65 },
//     { name: "Aman", marks: 90 },
//     { name: "Rohit", marks: 70 },
//     { name: "Karan", marks: 80 }
// ];
// const output = students.filter( (data) => {
//     return data.marks > 75;
// })
// console.log("Outputs are :", output);

// 15. Filter Expensive Products
// Get products whose prices are greater than ₹5000.
// Sol :
// let products = [
//     { name: "Laptop", price: 45000 },
//     { name: "Mouse", price: 500 },
//     { name: "Mobile", price: 15000 },
//     { name: "Keyboard", price: 2000 },
//     { name: "Tablet", price: 12000 }
// ];
// const output = products.filter( (data) => {
//     return data.price > 5000;
// })
// console.log("Prices Greater Than 5000 are :", output);




// Map() Method Problem Solving Examples ::
// ------------>


// JavaScript Map() – 10 Practice Questions

// 1. Double Each Number
// Question: Given an array of numbers, create a new array where every number is multiplied by 2.
// Sol :
// let numbers = [2, 4, 6, 8, 10];

// const output = numbers.map( (num) => {
//     return num * 2;
// })
// console.log("Multiples of 2 Are :", output);


// 2. Square Each Number
// Question: Create a new array containing the square of every number.
// Sol :
// let numbers = [2, 3, 4, 5, 6];

// const output = numbers.map( (num) => {
//     return num * num;
// })
// console.log("Square of Every Numbers Are :", output);


// 3. Convert Names to Uppercase
// Question: Convert every name in the array into uppercase letters.
// Sol :
// let names = ["ayush", "rahul", "rohit", "aman"];
// const output = names.map( (name) => {
//     return name.toUpperCase();
// })
// console.log("Uppercase Letters Are :", output);


// 4. Add 10 to Each Number
// Question: Add 10 to every number in the given array.
// Sol :
// let numbers = [5, 10, 15, 20];
// const output = numbers.map((num) => {
//     return num + 10;
// })
// console.log("New Array is :", output);

// 5. Extract Person Names
// Question: Given an array of objects, create a new array containing only the names.
// Sol :
// let users = [
//     { id: 1, name: "Ayush", age: 22 },
//     { id: 2, name: "Rahul", age: 24 },
//     { id: 3, name: "Aman", age: 21 }
// ];
// const output = users.map( (data) => {
//     return data.name
// })
// console.log("Those Names are :", output);


// 6. Calculate Discounted Prices
// Question: Reduce every product price by 10% and return the updated prices.
// Sol :
// let prices = [1000, 2000, 3000, 4000];
// const output = prices.map( (num) => {
//     let discount = num * 10 / 100;
//     let finalprize = num - discount;
//     return finalprize;
// })
// console.log("Final Prize is :", output);


// 7. Extract Product Names
// Question: Given an array of products, return a new array containing only product names.
// Sol :
// let products = [
//     { id: 1, product: "Laptop", price: 50000 },
//     { id: 2, product: "Mobile", price: 20000 },
//     { id: 3, product: "Tablet", price: 15000 }
// ];

// const output = products.map( (data) => {
//     return data.product;
// })

// console.log("Output is :", output);


// 8. Convert Celsius to Fahrenheit
// Question: Convert every temperature from Celsius to Fahrenheit.
// Sol :
// let celsius = [0, 10, 20, 30, 40];
// const output = celsius.map( (num) => {
//     return (num * 9/5) + 32
// })
// console.log("Result is :", output);


// 9. Add Bonus to Employee Salaries
// Question: Increase every employee's salary by ₹5,000 and return updated employee objects.
// Sol :
// let employees = [
//     { name: "Ayush", salary: 20000 },
//     { name: "Rahul", salary: 25000 },
//     { name: "Aman", salary: 30000 }
// ];

// const output = employees.map( (data) => {
//     return data.salary + 5000;
// })

// console.log("Output is :", output);


// 10. Add Status to Students
// Question: Given an array of students, create a new array of objects containing their name and a status of "Active".
// Sol :
// let students = [
//     { id: 1, name: "Ayush" },
//     { id: 2, name: "Rahul" },
//     { id: 3, name: "Aman" }
// ];

// const output = students.map( (detail) => {
//     return {
//         id : detail.id,
//         name : detail.name,
//         status : "Active"
//     }
// })
// console.log("New Object is :", output);


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// ----------------->> Reduce Method Problem Solving Examples :::


// JavaScript reduce() – 15 Practice Questions
// ----------------->


// Level 1: Beginner


// 1. Calculate Total Sum
// Use reduce() to calculate the sum of all numbers in the array.
// Sol :
// let numbers = [10, 20, 30, 40, 50];
// const output = numbers.reduce( (acc, curr) => {
//     return acc + curr;
// }, 0)
// console.log("Total is :", output);

// 2. Calculate Average
// Find the average of all numbers using reduce().
// Sol :
// let numbers = [10, 20, 30, 40, 50];
// const output = numbers.reduce( (acc, curr) => {
//     return acc + curr;
// }, 0)

// const average = output / numbers.length;
// console.log("Average of Array is :", average);

// 3. Find Maximum Number
// Find the largest number in the array using reduce().
// Sol :
// let numbers = [10, 20, 30, 40, 50];
// const output = numbers.reduce( (acc, curr) => {
//     return curr > acc ? curr : acc;
// }, numbers[0])
// console.log("Highest Value is :", output);

// 4. Find Minimum Number
// Find the smallest number in the array using reduce().
// Sol :
// let numbers = [10, 20, 30, 40, 50];
// const output = numbers.reduce( (acc, curr) => {
//     return curr < acc ? curr : acc
// }, numbers[0])
// console.log("Smallest Value is :", output);

// 5. Count Total Elements
// Count the total number of elements using reduce().
// Sol :
// let numbers = [10, 20, 30, 40, 50];
// const output = numbers.reduce( (acc,curr) => {
//     return acc + 1 
// }, 0)
// console.log("Total Length is :", output);


// Array for Questions 6–10:
// -------->

// 6. Calculate Total Cart Value
// Calculate the total shopping amount using price and quantity.
// Sol :
// let cart = [
//     { name: "Shoes", price: 2000, quantity: 2 },
//     { name: "T-Shirt", price: 500, quantity: 3 },
//     { name: "Jeans", price: 1500, quantity: 1 },
//     { name: "Watch", price: 3000, quantity: 2 }
// ];

// const output = cart.reduce( (acc,curr) => {
//     return acc + (curr.price * curr.quantity)
// }, 0)

// console.log("Total is :", output);

// 7. Calculate Total Quantity
// Find the total number of products purchased.
// Sol :
// let cart = [
//     { name: "Shoes", price: 2000, quantity: 2 },
//     { name: "T-Shirt", price: 500, quantity: 3 },
//     { name: "Jeans", price: 1500, quantity: 1 },
//     { name: "Watch", price: 3000, quantity: 2 }
// ];

// const output = cart.reduce( (acc,curr) => {
//     return acc + curr.quantity;
// }, 0)

// console.log("Total Number of Product are :", output);

// 8. Calculate Average Product Price
// Calculate the average price of all products.
// Sol :
// let cart = [
//     { name: "Shoes", price: 2000, quantity: 2 },
//     { name: "T-Shirt", price: 500, quantity: 3 },
//     { name: "Jeans", price: 1500, quantity: 1 },
//     { name: "Watch", price: 3000, quantity: 2 }
// ];

// const output = cart.reduce( (acc,curr) => {
//     return acc + curr.price;
// }, 0)

// const average = output / cart.length
// console.log("Average Price is :", average);

// 9. Find Most Expensive Product
// Find the product with the highest price using reduce().
// Sol :
// let cart = [
//     { name: "Shoes", price: 2000, quantity: 2 },
//     { name: "T-Shirt", price: 500, quantity: 3 },
//     { name: "Jeans", price: 1500, quantity: 1 },
//     { name: "Watch", price: 3000, quantity: 2 }
// ];

// let expencive = cart.reduce( (acc,curr) => {
//     return curr.price > acc.price ? curr : acc
// })

// console.log("Expencive Price is :", expencive);

// 10. Calculate Total Items Cost
// Calculate the total cost of products where quantity is greater than 1.
// Sol :
// let cart = [
//     { name: "Shoes", price: 2000, quantity: 2 },
//     { name: "T-Shirt", price: 500, quantity: 3 },
//     { name: "Jeans", price: 1500, quantity: 1 },
//     { name: "Watch", price: 3000, quantity: 2 }
// ];

// let total = cart.reduce((acc, curr) => {
//     if (curr.quantity > 1) {
//         return acc + (curr.price * curr.quantity);
//     }

//     return acc;
// }, 0);

// console.log(total); // 8500


// ------------------------------>
// Array for Questions 11–15:


// 11. Calculate Total Marks
// Calculate the total marks obtained by all students.
// Sol :
// let students = [
//     { name: "Rahul", marks: 85 },
//     { name: "Aman", marks: 70 },
//     { name: "Priya", marks: 95 },
//     { name: "Simran", marks: 60 },
//     { name: "Karan", marks: 80 }
// ];

// const output = students.reduce( (acc, curr) => {
//     return acc + curr.marks
// }, 0)

// console.log("Total Matks is :", output);


// 12. Find Topper Student
// Find the student who scored the highest marks.
// Sol :
// let students = [
//     { name: "Rahul", marks: 85 },
//     { name: "Aman", marks: 70 },
//     { name: "Priya", marks: 95 },
//     { name: "Simran", marks: 60 },
//     { name: "Karan", marks: 80 }
// ];

// const output = students.reduce( (acc,curr) => {
//     return curr.marks > acc ? curr : acc;
// }, students[0].marks)

// console.log("Highest Marks are :", output);


// 13. Count Passed Students
// Count students who scored 70 or more marks.
// Sol :
// let students = [
//     { name: "Rahul", marks: 85 },
//     { name: "Aman", marks: 70 },
//     { name: "Priya", marks: 95 },
//     { name: "Simran", marks: 60 },
//     { name: "Karan", marks: 80 }
// ];

// const result = students.reduce( (acc,curr) => {
//     if(curr.marks >= 70){
//         return acc + 1;
//     } 
//     return acc;
// }, 0)

// console.log("Students Are :", result);


// 14. Create Name List
// Use reduce() to create an array containing only student names.
// Sol : 
// let students = [
//     { name: "Rahul", marks: 85 },
//     { name: "Aman", marks: 70 },
//     { name: "Priya", marks: 95 },
//     { name: "Simran", marks: 60 },
//     { name: "Karan", marks: 80 }
// ];

// let result = students.reduce( (acc, curr) => {
//     acc.push(curr.name)

//     return acc;
// }, [])

// console.log("Name sare :", result);


// 15. Group Students by Result
// Use reduce() to group students into Passed and Failed categories.
// Passing marks: 70
// Sol : 
// let students = [
//     { name: "Rahul", marks: 85 },
//     { name: "Aman", marks: 70 },
//     { name: "Priya", marks: 95 },
//     { name: "Simran", marks: 60 },
//     { name: "Karan", marks: 80 }
// ];

// const result = students.reduce( (acc, curr) => {
//     if(curr.marks >= 70){
//       acc.Passed.push(curr.name)
//     } else {
//         acc.Fail.push(curr.name);
//     }
//     return acc;
// },{
//     Passed : [],
//     Fail : []
// }) 

// console.log(result);












































