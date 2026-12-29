// Promises in JavaScript ::


// ---------> First way to create and run promises 
// const promiseOne = new Promise((resolve, reject) => {
//     // Do an async task.
//     //  DB Calls, CryptoGraphy, NetworkCalls
//     setTimeout(() => {
//         console.log('Async task is complete');
//         resolve();
//     }, 1000)
// });


// const output = promiseOne.then(() => {
//     console.log('Promise Consumed');
// })



// // ---------> Second way to create and run promises

// new Promise((resolve,reject) => {
//     setTimeout(() => {
//         console.log('Flipkart parsel Delivered');
//         resolve()
//     },1000)
// }).then(() => {
//     console.log("Payment Complete");
// })



// // ---------> Third way to create and run promises

// const promiseThree = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve({userName : "Rohit kumar Yadav", emailID : "kumarayush8117@gmail.com"})
//     },1000)
// })

// promiseThree.then((user) => {
//     console.log(user);
// })



// // ---------> Fourth way to create and run promises


// const promiseFour = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         let error = false;
//         if(!error){
//             resolve({userName : "Gopal Yadav", age : 32, isMarried : true,})
//         } else{
//             reject('ERROR : Something went wrong.')
//         }
//     },1000)
// })

// promiseFour.then((user) => {
//     console.log(user);
//     return user.userName
// }).then((userName) => {
//     console.log("Username is :", userName);
// }).catch((someError) => {
//     console.log(someError);
// }).finally(() => {
//     console.log('The promise is either Resolved or Rejected');
// })


// Here i uerstand about how  :
// .then(), .catch() & .finally() use or works in Promises In JavaScript.



































































































