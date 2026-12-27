// Async Logics in Javascript --->
// ------------------------>


// ------------------------------>
// setTimeout() Method :

// --->
// setTimeout(() => {
//     console.log("Hello, Ayush");
// }, 2000)


// --->
// const runIt = () => {
//     console.log("Hello Ayush");
// }
// setTimeout(runIt,2000);


// --->
// const changeText = () => {
//     document.querySelector('h1').textContent = "World Best Logic Building";
// }

// const changeMe = setTimeout(changeText,2000);

// document.querySelector("#stop").addEventListener('click',() => {
//     clearTimeout(changeMe);
//     console.log("STOPPED");
// })



// ------------------------------>
// setInterval() Method :

// // 1. Use 'let' so the interval ID can be updated later
// let intervalId = null;

// const sayTime = (str) => {
//     console.log(str, Date.now());
// }

// // 2. Start Button
// document.querySelector('#start').addEventListener('click', () => {
//   // Check if an interval is already running to prevent multiple timers stacking up
//   if (!intervalId) {
//     intervalId = setInterval(sayTime, 1000, "Hello");
//   }
// });

// // 3. Stop Button
// document.querySelector('#stop').addEventListener('click', () => {
//   clearInterval(intervalId);
//   intervalId = null; // Reset to null so the Start button works again
// });










// ----------------------------------------------------------------------------------------------->
// ---------------------------------->

// #API Requests and V8 Engine in Javascript ::



















































































































