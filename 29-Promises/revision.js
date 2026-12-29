// Revision :


// ---->
// const promiseOne = new Promise((resolve, reject) => {
    
//     setTimeout(() => {
//         console.log('Parcel Deliverd');
//         resolve();
//     }, 2000)
    
// }).then(()=>{
//     console.log('Payment Received');
// })


// ---->
// const promiseTwo = new Promise((resolve, reject) => {
    
//     setTimeout(() => {
//         resolve({userName : 'Ayush Thakur', age : 25, isMarried : false});
//     }, 2000)
    
// }).then((userData)=>{
//     return userData.userName
// }).then((userName) => {
//   console.log(userName);
// })


// // ---->
// const promiseTwo = new Promise((resolve, reject) => {
    
//     setTimeout(() => {
//         // resolve({userName : 'Ayush Thakur', age : 25, isMarried : false});
//         reject('Something went wrong here - try nexttime');
//     }, 2000)
    
// }).then((userData)=>{
//     return userData.userName
// }).then((userName) => {
//   console.log(userName);
// }).catch((error) => {
//     console.log('Error Detected :', error);
// })



// ---->
// const promiseTwo = new Promise((resolve, reject) => {
    
//     setTimeout(() => {
//         // resolve({userName : 'Ayush Thakur', age : 25, isMarried : false});
//         reject('Something went wrong here - try nexttime');
//     }, 2000)
    
// }).then((userData)=>{
//     return userData.userName
// }).then((userName) => {
//   console.log(userName);
// }).catch((error) => {
//     console.log('Error Detected :', error);
// }).finally((data) => {
//     console.log('Finally result declared');
// })




































































































