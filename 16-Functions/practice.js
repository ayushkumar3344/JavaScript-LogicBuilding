// #Practice Work --->



// 🟢 Basic Function Tasks  ---> 


// Q1 : Greeting Function
// Create a function that takes a person's name as a parameter and prints:
// Hello, Ayush!
// Sol : 
// function person(name){
//     console.log(`Hello, ${name}`);
// }

// person(prompt('Enter Your Name'));


// Q2 : Add Two Numbers
// Create a function that accepts two numbers and returns their sum.
// Sol : 
// function sum(num1, num2){
//     return num1 + num2;
// }

// const output = sum(34, 67);
// console.log("Total is :", output);


// Q3 : Subtract Two Numbers
// Create a function that accepts two numbers and returns their difference.
// Sol :
// function sum(num1, num2){
//     return num1 - num2;
// }

// const output = sum(56, 76);
// console.log("Output is :", output);


// Q4 : Find Square
// Create a function that accepts a number and returns its square.
// Sol :
// function sum(getNum){
//     return getNum * 2
// }

// const output = sum(5);
// console.log("Output is :", output);


// Q5 : Check Even or Odd
// Create a function that accepts a number and returns whether it is even or odd.
// Sol :
// function count(num){
//     if(num % 2 === 0){
//         console.log(`Yes ${num} is Even Number`);
//     } else {
//         console.log(`${num} is Odd Number`);
//     }
// }

// console.log(count(2222));


// Q6 : Find Largest Number
// Create a function that accepts two numbers and returns the larger number.
// Sol :
// function sum(num1, num2){
//     if(num1 > num2){
//         console.log(`${num1} is Greater Number`);
//     } else{
//         console.log(`${num2} is Greater Number`);
//     }
// }

// const output = sum(498, 295);
// console.log("Output is :", output);


// Q7 : Calculate Age
// Create a function that accepts a birth year and calculates the person's current age.
// Sol :
// function ageFinder(birthYear){
//     const currentyear = new Date().getFullYear();
//     return currentyear - birthYear
// }

// const output = ageFinder(prompt('Enter Your Birth Year Here :'))
// console.log("Current Age is : ", output);





// #PRACTICE QUESTIONS >>>> 


// Q1> Greeting Function
// Create a function greetUser() that prints "Hello, JavaScript!".
// Solution : 
// function greetUser(){
//     console.log("Hello, JavaScript!!");
// }
// greetUser();


// Q2> Personalized Greeting
// Create a function that accepts a user's name and prints "Hello, Ayush!".
// Solution : 
// function user(name){
//     console.log("Hello", name);
// }
// user('Ayush')


// Q3> Add Two Numbers
// Create a function addNumbers(a, b) that returns the sum of two numbers.
// Solution :
// function addNumbers(a,b){
//     return a + b;
// }

// const output = addNumbers(34, 56);
// console.log("Output is :", output);


// Q4> Subtract Two Numbers
// Create a function subtract(a, b) that returns the difference between two numbers.
// Solution :
// function subtract(a, b){
//     return a - b;
// }

// const output = subtract(4690, 3945);
// console.log("Output is :", output);


// Q5> Square of a Number
// Create a function square(num) that returns the square of a number.
// Solution :
// function square(num){
//     return num * num;
// }

// const output = square(2);
// console.log("Output is :", output);


// Q6> Check Even or Odd
// Create a function checkEvenOdd(num) that returns "Even" if the number is even and "Odd" otherwise.
// Solution :
// function checkEvenOdd(num){
//     if(num % 2 === 0){
//         console.log(`${num} is even number`);
//     } else {
//         console.log(`${num} is odd number`);
//     }
// }
// checkEvenOdd(prompt('Enter Any Number Here :'))


// Q7> Find the Larger Number
// Create a function findMax(a, b) that returns the larger of the two numbers.
// Solution :
// function findMax(a, b, c, d ,e){
//     return Math.max(a,b,c,d,e)
// }
// const output = findMax(484, 284, 694, 938, 485);
// console.log("Output is :",output);


// Q8> Calculate Area of Rectangle
// Create a function rectangleArea(length, width) that returns the area of a rectangle.
// Solution :
// function rectangleArea(length, width){
//     return length * width;
// }
// const output = rectangleArea(455, 635);
// console.log("Output is :", output);


// Q9> Check Voting Eligibility
// Create a function checkVotingAge(age) that returns "Eligible" if age is 18 or above, otherwise "Not Eligible".
// Solution :
// function checkVotingAge(age){
//     if(age < 18){
//         console.log("Not Eligible for Voting");
//     } else {
//         console.log("You are Eligible");
//     }
// }

// checkVotingAge(72);




// 🟡 Intermediate Level ---> 


// Q1> Find the Largest of Three Numbers
// Create a function largestOfThree(a, b, c) that returns the largest number.
// Solution :
// function largestOfThree(a, b, c){
//     return Math.max(a,b,c)
// }
// const output = largestOfThree(34, 53, 29);
// console.log("Largest Number is :", output);


// Q2> Count Characters
// Create a function countCharacters(str) that returns the number of characters in a string.
// Solution :
// function countCharacters(str){
//     return str.length
// }
// const output = countCharacters("Ayush Kumar");
// console.log("Total Character are : ", output);


// Q3> Reverse a String
// Create a function reverseString(str) that returns the reversed string.
// Solution :
// function reverseString(str){
//     return str.split('').reverse().join('');
// }
// const output = reverseString("Ayush")
// console.log("Reverse string is :", output);


// Q4> Count Vowels
// Create a function countVowels(str) that returns the total number of vowels (a, e, i, o, u) in a string.
// Solution :
// function countVowels(str) {
//     let count = 0;

//     for (let char of str.toLowerCase()) {
//         if (
//             char === "a" ||
//             char === "e" ||
//             char === "i" ||
//             char === "o" ||
//             char === "u"
//         ) {
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countVowels("Education"));




// ---------------------------> Practice Examples


// Level 1: Basic Functions

// 1. Add Two Numbers
// Create a function that accepts two numbers and returns their sum.
// Sol :
// function mySum(num1, num2){
//     console.log("Total Answer is : ", num1 + num2);
// }
// mySum(674,385);

// 2. Square a Number
// Create a function that accepts a number and returns its square.
// Sol :
// function mySum(number){
//     return number * number
// }
// const result = mySum(10);
// console.log("Answer is :", result);

// 3. Check Even or Odd
// Create a function that accepts a number and returns whether it is even or odd.
// Sol :
// function checkOperator(num){
//     if(num % 2 === 0){
//         console.log("Even Number", num); 
//     } else {
//         console.log("Odd Number", num);
//     }
//     return num;
// }

// const result = checkOperator(97);
// console.log("Final Output", result);

// 4. Find Maximum Number
// Create a function that accepts two numbers and returns the greater number.
// Sol :
// function findMax(num1,num2){
//     return Math.max(num1,num2)
// }
// const output = findMax(50,30);
// console.log("Highest Number is :", output);

// 5. Convert Celsius to Fahrenheit
// Create a function that accepts Celsius and converts it into Fahrenheit.
// Formula: (Celsius × 9/5) + 32
// Sol :
// function convertTemperature(Celsius){
//     return (Celsius * 9/5) + 32
// }

// const output = convertTemperature(45);
// console.log("Fahrenheit Temperature is :", output);

// Level 2: Function with Conditions

// 6. Check Positive or Negative
// Create a function that accepts a number and checks whether it is positive, negative, or zero.
// Sol :
// function check(num){
//     if(num > 0){
//         return "Positive Number"
//     } else if(num < 0){
//         return "Negative Number"
//     } else{
//         return "Its Zero"
//     }
// }

// const output = check(0);
// console.log("The Number Weather is :", output);

// 7. Calculate Discount
// Create a function that accepts a product price and discount percentage and returns the final price.
// Sol :
// function productData(price, discount){
//     let discountPrice = price * discount / 100;
//     let finalPrice = price - discountPrice;
//     return finalPrice
// }

// const output = productData(7839,45)
// console.log("Output is :", output);

// 8. Check Voting Eligibility
// Create a function that accepts a person's age and checks whether they are eligible to vote.
// Sol :
// function checkEligibility(name,age){
//     if(age >= 18){
//         return `${name} you are eligible for voting`
//     } else {
//         return `${name} Sorry your are underAge, Not Eligible for Vote`
//     }
// }

// const output = checkEligibility("Mohit Chouhan", 43)
// console.log("Dear User :", output);

// 9. Find Largest of Three Numbers
// Create a function that accepts three numbers and returns the largest number.
// Sol : 
// function findLargest(num1,num2,num3){
//     return Math.max(num1,num2,num3)
// }

// const output = findLargest(945,403,604);
// console.log("Largest Number is :", output);

// 10. Calculate Grade
// Create a function that accepts marks and returns a grade:
// - 90–100 = A
// - 80–89 = B
// - 70–79 = C
// - 60–69 = D
// - Below 60 = Fail
// Sol :
// function checkGrade(marks){
//     if(marks >= 90 && marks <= 100){
//         return "Grade A"
//     } else if(marks >= 80){
//         return "Grade B"
//     } else if(marks >= 70){
//         return "Grade C"
//     } else if(marks >= 60){
//         return "Grade D"
//     } else if(marks >= 0){
//         return "Fail"
//     } else {
//         return "Invalid Marks"
//     }
// }

// const output = checkGrade(24)
// console.log("Your Grade is :", output);



// Level 3: String Functions
// _________________________


// 11. Reverse a String
// Create a function that accepts a string and returns it in reverse order.
// Sol : 
// function reverseData(str){
//     return  str.split("").reverse().join("");
// }

// const output = reverseData("AyushBhai");
// console.log("Reverse Data is :", output);

// 12. Count String Characters
// Create a function that accepts a string and returns the total number of characters.
// Sol :
// function totalChar(str){
//     return str.length;
// }

// const output = totalChar("Ayush Methta")
// console.log("Ouput is :", output);

// 13. Convert to Uppercase
// Create a function that accepts a string and converts it into uppercase.
// Sol :
// function large(str){
//     return str.toUpperCase()
// }

// const output = large("ayush bhai zindabaad")
// console.log("The Capital Characters are :", output);

// 15. First Character
// Create a function that accepts a string and returns its first character.
// Sol : 
// function firstChar(str){
//     return str.charAt(0);
// }

// const output = firstChar("Mohit Sharma");
// console.log("Fist Character is:", output);

// const name = "Ayush";
// console.log(name.__proto__);


// Level 4: Array & Object Functions

// 16. Calculate Array Sum
// Create a function that accepts an array of numbers and returns their total sum.
// Example: [10, 20, 30, 40] → 100
// Sol : 
// const myNum = [10, 20, 30, 40];

// function handleArray(anyArray){
//     return anyArray[0] + anyArray[1] + anyArray[2] + anyArray[3]
// }

// const output = handleArray(myNum);
// console.log("Total of Array is :", output);

// 17. Find Array Maximum
// Create a function that accepts an array and returns its largest number. Do not use loops.
// Sol :
// const myArr = [456,294,957,327,532];

// function handleArray(anyArray){
//     return Math.max(...anyArray)
// }

// const output = handleArray(myArr);
// console.log("The Largest Number of Array is :", output);

// 18. Get First Array Element
// Create a function that accepts an array and returns its first element.
// Sol :
// const myArr = [456,294,957,327,532];

// function handleArray(anyArray){
//     return anyArray[0];
// }

// const output = handleArray(myArr);
// console.log("First Element is :", output);

// 19. Student Information
// Create a function that accepts a student object containing name, age, and marks and returns a formatted student introduction.
// Sol :
// const student = {
//     name : "Vipul Yadav",
//     age : 32,
//     marks : 435,
// }

// function handleObject(anyObj){
//     return `Hye, my Name is ${anyObj.name} and I am ${anyObj.age} years old and my Marks in 12th is ${anyObj.marks} out of 500.`
// }

// const output = handleObject(student);
// console.log("The Student Introduction is :", output);

// 20. Calculate Total Price
// Create a function that accepts a product object containing price and quantity and returns the total price.
// Sol :
// const productData = {
//     price : 4999,
//     quantity : 3,
// }

// function handleObject(anyObj){
//     return anyObj.price * anyObj.quantity
// }

// const output = handleObject(productData);
// console.log("Final Price is :", output);

// ------------------------------------------------------------------------------------------
// __________________________________________________________________________________________________







































































