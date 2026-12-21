// Revision of High Order Array Loop ::


// ["","","",""]
// [{},{},{},{}]


// for of ::

// --->
// const arr = [1,2,3,4,5,6];
// for (const num of arr) {
//     console.log(`Numbers Are ${num}`);
// }

// --->
// const stateNames = ["Ladakh", "Himachal Pradesh", "Mumbai", "Karachi", "Delhi", "Chandigarh"];

// for (const places of stateNames) {
//     if(places == "Mumbai"){
//         console.log("Mumbai Detected");
//         continue;
//     }
//     console.log(places);
// }

// --->
// const fullName = "Rohit Mishra";
// for(const name of fullName){
//     if(name.includes('M')){
//         console.log("Yes you are Right", name);
//         continue
//     }
//     console.log(name);
// }


// ----------------->
// Map

// const map = new Map();

// map.set("IN",'India')
// map.set('USA','United State Of America')
// map.set('FN','France')

// console.log(map);


// ------------------>

// const myObj = {
//     game1 : "FreeFire",
//     game2 : "PUBG",
//     game3 : "CallOfDuty",
//     game4 : "GTA5"
// }

// For Of loop not working on Objects because its iterable :
// for (const games of myObj) {
//     console.log(games);
// }

// forIn -->
// for (const key in myObj) {
//    console.log(`${key} is ${myObj[key]}`);
// }


//  ForIn Loop with Array ::
// ------------------------->

// const studentNames = ['Ayush', 'Shivam', 'Shiwali', 'Goutam', 'Ritika', "Preeti"];

// for (const name in studentNames) {
//     if(studentNames[name] === "Ritika"){
//         console.log("Ritika");
//         continue;
//     }
//     console.log(studentNames[name]);
// }

































































































