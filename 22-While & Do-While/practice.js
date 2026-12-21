// Practice Work Start Here ----->


// ---------------------->
// Beginner Level -->


// Q1: Print Numbers from 1 to 10
// Write a while loop to print numbers from 1 to 10.
// Sol :
// let i = 1;

// while(i <= 10){
//     console.log(`Value is ${i}`);
//     i++;
// }


// Q2: Print Even Numbers
// Print all even numbers from 1 to 20 using a while loop.
// Sol :
// let i = 1;

// while(i <= 20){
//     if(i % 2 === 0){
//         console.log(`Values are ${i}`);
//     }
//     i++;
// }


// Q3: Print Odd Numbers
// Print all odd numbers from 1 to 20 using a while loop.
// Sol :
// let i = 1;

// while(i <= 20){
//     if(i % 2 !== 0){
//         console.log(`Odd Numbers Are : ${i}`);
//     }
//     i++;
// }


// Q4: Print Numbers in Reverse
// Print numbers from 10 down to 1.
// Sol :
// let i = 10;

// while(i >= 1){
//     console.log(`Reverse Values are : ${i}`);
//     i--;
// }


// Q5: Print Multiplication Table
// Take a number from the user and print its multiplication table from 1 to 10.
// Sol :
// let num = Number(prompt('If you want the multiple of any number please typed here that number :'));
// let i = 1;

// while(i <= 10){
//     console.log(`${num} * ${i} = ${num * i}`);
//     i++;
// }


// Q6: Calculate the Sum from 1 to N
// Take a number n and calculate the sum of all numbers from 1 to n.
// Sol :
// let n = 20;
// let i = 1;

// let sum = 0;

// while(i <= n){
//     sum = sum + i;
//     i++;
// }

// console.log("Total Value of Sum is :", sum);


// Q7: Count from 1 to 100
// Print numbers from 1 to 100, but print "Fizz" for multiples of 3.
// Sol :
// let i = 1;

// while(i <= 100){
//     if(i % 3 === 0){
//         console.log("Fizz");
//     } else{
//         console.log(i);
//     }
//     i++;
// }



// ---------------------------->
// Intermediate Level --->


// Q1: Find the Factorial
// Take a number and calculate its factorial using a while loop.
// Example: 5 → 120
// Sol :
// let num = 45;
// let factorial = 1;
// let i = 1;

// while(i <= num){
//     factorial = factorial * i;
//     i++;
// }

// console.log("Factorials are :", factorial);


// Q2: Count Digits in a Number
// Count how many digits are present in a number.
// Example: 45678 → 5 digits
// Sol :
// let num = 45678;
// let count = 0;

// while(num > 0){
//     num = Math.floor(num / 10)
//     count++;
// }

// console.log("Total Digits are =", count);





// for (let i = 1; i <= 20; i++) {

//     if(i === 8){
//         console.log(`${i} is Detected`);
//         continue;
//     }

//     console.log(i);
    
// }


// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// While or Do-While Problem Solving Examples :-->



// Part 1: While Loop (Questions 1–10)
// ---->

// Q1. Print Numbers
// Write a program to print numbers from 1 to 10 using a while loop.
// Sol :
// let i = 1;

// while(i <= 10){
//     console.log("Numbers Are :", i);
//     i = i + 1
// }

// Q2. Reverse Counting
// Print numbers from 10 to 1 using a while loop.
// Sol : 
// let i = 10;

// while( i >= 1){
//     console.log( i);
//     i--
// }

// Q3. Even Numbers
// Print all even numbers between 1 and 50.
// Sol : 
// let i = 1;

// while(i <= 50){
//     if(i % 2 == 0){
//         console.log(`Even Number ${i}`);
//     }
//     i++;
// }

// Q4. Odd Numbers
// Print all odd numbers between 1 and 30.
// Sol : 
// let i = 1;
// while(i <= 30){
//     if(i % 2 !== 0){
//         console.log(i);
//     }
//     i++;
// }

// Q5. Sum of Numbers
// Calculate the sum of numbers from 1 to 100.
// Sol : 
// let i = 1;
// let total = 0;

// while(i <= 100){
//     total = total + i;
//     i++
// }

// console.log("Total is :", total);

// Q6. Multiplication Table
// Take a number and print its multiplication table up to 10.
// Sol :
// let i = 1;
// let userNum = Number(prompt("If you want the multiple of Any number please typed here :"));

// while(i <= 10){
//     console.log(`${userNum} * ${i} = ${userNum * i}`);
//     i++; 
// }


// Part 2: Do-While Loop Solutions (11–20)
// ------------------>

// Q11. Print Numbers
// Print numbers from 1 to 20 using a do-while loop.
// Sol :
// let i = 1;

// do{
//     console.log(i);
//     i++;
// }while(i<=10)

// Q12. Reverse Counting
// Print numbers from 20 to 1 using a do-while loop.
// Sol :
// let i =10;
// do{
//     console.log("Reverse Num", i);
//     i--;
// }while(i>=1)

// Q13. Sum of Even Numbers
// Calculate the sum of all even numbers between 1 and 50.
// Sol :
// let i = 1;
// let total = 0;

// do{
//     if(i % 2 === 0){
//         total = total + i;
//     }
//     i++;
// }while(i<=50);

// console.log("Total is :", total);


































































































































