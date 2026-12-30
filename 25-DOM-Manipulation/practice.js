// ---------------------------------------------->
// DOM Manipulation practice Work Start Here :--->


// const h1 = document.createElement('h1');
// console.log(h1);
// h1.className = "heading"
// h1.id = "main-title"
// h1.style.backgroundColor = "Purple"
// h1.style.padding = '20px';
// h1.style.margin = '15px';
// h1.style.borderRadius = '10px';
// h1.innerText = "Hello, JavaScript";

// document.body.appendChild(h1);


// ----------------------------------------------->
// Target Html Elements And Using DOM Properties -->


// const parentEl = document.querySelector('.parent');
// console.log(parentEl.children);
// console.log(parentEl.children[2].style.backgroundColor = "Orange");
// console.log(parentEl.children[2].style.color = "Black");
// console.log(parentEl.children[2].style.borderRadius = "20px");
// console.log(parentEl.children[2].style.padding = "0px 12px");
// console.log(parentEl.children[2].innerText = "Hello: Javascript");


// ----------------------------------------------->
// Acces FirstChild and LastChild or parent Element  -->

// const parentEl = document.querySelector('.parent');
// console.log(parentEl);
// console.log(parentEl.children);


// const parentEl = document.querySelector('.parent');
// console.log(parentEl.firstElementChild.innerText);
// console.log(parentEl.lastElementChild.innerText);

// const childNodeEl = document.querySelector('.day');
// console.log(childNodeEl);
// console.log(childNodeEl.parentElement);


// ----------------------------------------------->
// here i access and manage ClassList node child and using forEach loop at all -->

// const allDays = document.getElementsByClassName('day')
// // console.log(allDays);

// const arraysDay = Array.from(allDays);
// console.log(arraysDay);

// arraysDay.forEach( (days) => {
//     days.style.backgroundColor = "purple";
//     days.style.padding = '20px 20px'
//     days.style.margin = '20px'
//     days.style.borderRadius = '10px'
//     days.style.cursor = 'pointer'
// } )




// ------------------------------------------------------->
// ------------------------------------------------------->
// ##Practice Task Questions of DOM Manupulation Start here :: 
// DOM Manipulation — 40 Practice Tasks ::


// 🟢 Level 1: DOM Selection & Text — 1–10


// Q1: Select a heading and change its text from "Hello World" to "Welcome to JavaScript".
// Sol ::
// const headingEl = document.querySelector('h1');
// console.log(headingEl);
// headingEl.innerText = 'JavaScript';


// Q2: Select a paragraph and change its text color using JavaScript.
// Sol ::
// const para = document.querySelector('p');
// para.style.color = "yellow"


// Q3: Select an element by its id and change its background color.
// Sol ::
// const paragraph = document.querySelector('#paragraph');
// paragraph.style.backgroundColor = "purple"


// Q4: Select all <p> elements and change their font size.
// Sol ::
// const para = document.querySelectorAll('p');
// console.log(para);
// para.forEach((el) => {
//     el.style.fontSize = '30px'
// })


// Q5: Create a button that changes the text of a paragraph when clicked.
// Sol ::
// function handlePara(){
//     const para = document.querySelector('p');
//     para.style.color = "orange";
// }


// Q6: Create a button that hides a paragraph when clicked.
// Sol ::
// function handlePara(){
//     const para = document.querySelector('p');
//     para.style.display = 'none';
// }


// Q7: Create a button that shows a hidden paragraph when clicked.
// Sol ::
// function handleClose(){
//     const para = document.querySelector('p');
//     para.style.display = 'inline';
// }


// Q8: Create two buttons: Hide and Show. Make them hide/show a <div>.
// Sol ::
// function handlePara(){
//     const para = document.querySelector('p');
//     para.style.display = 'none';
// }

// function handleClose(){
//     const para = document.querySelector('p');
//     para.style.display = 'inline';
// }


// Q9: Create a button that toggles the visibility of a <div> every time it is clicked.
// Sol ::
// const h1 = document.querySelector('h1');

// function handleToggle(){
//     if(h1.style.display === "inline"){
//         h1.style.display = "none"
//     } else{
//         h1.style.display = 'inline';
//     }
// }


// Q10: Create a button that changes a heading between "Light Mode" and "Dark Mode".
// Sol ::
// const h1 = document.querySelector('h1');

// function handleToggle(){
//     if(h1.style.color === 'black'){
//         h1.style.color = 'white';
//     }else{
//         h1.style.color = "black";
//     } 
// }



// 🟡 Level 2: Classes & Styles — 11–20


// Q11: Create a button that adds a CSS class to a paragraph.
// Sol ::
// const h1 = document.querySelector('h1');
// const button = document.querySelector('button');

// button.addEventListener('click', () => {
//     h1.classList.add('newVal')
// })


// Q12: Create a button that removes a CSS class from a paragraph.
// Sol ::
// const h1 = document.querySelector('h1');
// const button = document.querySelector('button');

// button.addEventListener('click', () => {
//     h1.classList.remove('dataSolo')
// })


// Q13: Create a button that toggles a CSS class on a <div>.
// Sol ::
// const h1El = document.querySelector('h1');
// const toggleBtn = document.querySelector('#btn');

// console.log(h1El, toggleBtn);


// toggleBtn.addEventListener('click', () => {
//     h1El.classList.toggle('active')
// })


// Q14: Create a button that toggles a CSS class on a <div>.
// Sol ::

// const h1 = document.querySelector('h1');

// const button = document.querySelectorAll('button');
// console.log(button);

// button[0].addEventListener('click', () => {
//     h1.classList.toggle('red')
// })

// button[1].addEventListener('click', () => {
//     h1.classList.toggle('blue')
// })

// button[2].addEventListener('click', () => {
//     h1.classList.toggle('orange')
// })


// Q15: Create three buttons: Red, Green, Blue. Clicking each button should change the background color of a box.
// Sol ::

// const h1 = document.querySelector('h1');
// const buttons = document.querySelectorAll('.btn');

// buttons[0].addEventListener('click', () => {
//     h1.style.backgroundColor = 'red';
// })

// buttons[1].addEventListener('click', () => {
//     h1.style.backgroundColor = 'green';
// })

// buttons[2].addEventListener('click', () => {
//     h1.style.backgroundColor = 'Blue';
// })


// Q16: Create a button that increases the font size of a paragraph by 2px every time you click it.
// Sol ::
// const para = document.querySelector('#para');
// const btn = document.querySelector('#btn');
// let size = 16;

// btn.addEventListener('click', () => {
//     size = size + 2

//     para.style.fontSize = size + 'px';
// })


// Q17: Create a Dark Mode / Light Mode toggle using classList.
// Sol ::
// const btn = document.querySelector('button');

// btn.addEventListener('click', () => {
//     document.body.classList.toggle('active');
//     btn.classList.toggle('change')
// })


// Q17: Create a button that changes the text color of every paragraph on the page.
// Sol ::
// const para = document.querySelectorAll('.para');
// const btn = document.querySelector('button');

// console.log(para, btn);

// btn.addEventListener('click', () => {
//     para.forEach((content) => {
//         content.style.color = "Red";
//     })
// })


// Q18: Create a button that adds a border to a box and another button that removes it.
// Sol ::
// const boxEl = document.querySelector('#box');
// const addBtn = document.querySelector('#add');
// const removeBtn = document.querySelector('#remove');

// console.log(boxEl, addBtn, removeBtn);

// addBtn.addEventListener('click', () => {
//     boxEl.classList.add('addborder')
// })

// removeBtn.addEventListener('click', () => {
//     boxEl.classList.remove('addborder') 
// })


// Q19: Create a button that randomly changes the background color of a box.
// Sol ::
// const box = document.querySelector('#box');
// const btn = document.querySelector('#btn');


// btn.addEventListener('click', () => {

//     const colors = [ "red", "blue", "green", "yellow", "purple", "orange" ];
//     let randomIndex = Math.floor(Math.random() * colors.length);
//     box.style.backgroundColor = colors[randomIndex];

// })



// 🟠 Level 3: Creating & Removing Elements — 21–30


// Q21: Create a button that adds a new <li> item to an existing <ul>.
// Sol ::
// const ul = document.querySelector('#parent');

// const handleLists = (fruit) => {
//     const li = document.createElement('li');
//     li.innerText = fruit;
//     ul.appendChild(li);
// }

// handleLists("Graphes")
// handleLists('Mango')
// handleLists('Orange')






// ------------------------------------------------------------------------------->
// #Problem Solving Examples ::


// Level 1: Basic DOM Manipulation (1–10)


// 1. Change Heading
// Create a button that changes the heading text when clicked.
// Sol :
// const button = document.querySelector('.changeText');
// let heading = document.querySelector('#heading');

// button.addEventListener("click", () => {
//     heading.textContent= "JavaScript Approved"
// })


// 2. Background Changer
// Create 4 buttons to change the webpage background color.
// Sol :
// const red = document.querySelector('.red'),
//       blue = document.querySelector('.blue'),
//       orange = document.querySelector('.orange'),
//       purple = document.querySelector('.purple'),
//       body = document.querySelector('body');

// red.addEventListener('click', (e) => {
//     body.style.backgroundColor = "red";
// })

// blue.addEventListener('click', (e) => {
//     body.style.backgroundColor = "blue";
// })

// orange.addEventListener('click', (e) => {
//     body.style.backgroundColor = "orange";
// })

// purple.addEventListener('click', (e) => {
//     body.style.backgroundColor = "purple";
// })
      

// With Logic Implementation -->

// const buttons = document.querySelectorAll('.color');

// buttons.forEach( (button) => {
//     button.addEventListener('click', (e) => {
//         document.body.style.backgroundColor = e.target.textContent
//     })
// } )


// 3. Show & Hide Text
// Create a button that hides and displays a paragraph.
// Sol :
// const para = document.querySelector('.para'),
//       toggleBtn = document.querySelector('.toggler');

// toggleBtn.addEventListener('click', () => {
//     para.classList.toggle('hide');
// })
      

// 4. Font Size Controller
// Create two buttons to increase and decrease paragraph font size.
// Sol :
// const text = document.querySelector('.para'),
//       increase = document.querySelector('.increase'),
//       decrease = document.querySelector('.decrease');

// let fontSize = 16;

// increase.addEventListener('click', () => {
//     fontSize += 2
//     text.style.fontSize = `${fontSize}px`
// })

// decrease.addEventListener('click', () => {
//     if(fontSize > 8){
//         fontSize -= 2
//         text.style.fontSize = `${fontSize}px`
//     }
// })
      

// 5. Dark Mode
// Create a button to toggle between light and dark themes.
// Sol :
// const toggleBtn = document.querySelector('#btn'),
//       body = document.querySelector('body');

// toggleBtn.addEventListener('click', () => {
//     body.classList.toggle('light')
// })


// 6. Image Switcher
// Create 3 buttons to switch between 3 different images.
// Sol :
// const btn = document.querySelectorAll('.btn'),
//       imgTag = document.querySelector('img');


// btn.forEach( (pic) => {
//     pic.addEventListener('click', (e) => {
        
//         if(e.target.textContent === "Dog"){
//             imgTag.setAttribute('src','https://images.unsplash.com/photo-1561037404-61cd46aa615b?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')
//         } else if(e.target.textContent === "Snake"){
//             imgTag.setAttribute('src','https://plus.unsplash.com/premium_photo-1661854791838-6997f74a678c?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')
//         } else if(e.target.textContent === "Tiger"){
//             imgTag.setAttribute('src','https://images.unsplash.com/photo-1780844136504-1bb733f674ea?q=80&w=1425&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')
//         } else {
//             imgTag.setAttribute('src','https://plus.unsplash.com/premium_photo-1792009796079-f78b9716e482?q=80&w=1412&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')
//         }

//     })
// })
      

// 7. Text Color Changer
// Change the text color when a user clicks a button.
// Sol :
// const heading = document.querySelector('.heading'),
//       btn = document.querySelector('.btn');
      
// btn.addEventListener('click', () => {
//     heading.classList.toggle('changeColor')
// })
      

// 8. Character Counter
// Display the number of characters entered inside a textarea.
// Sol :
// const textArea = document.querySelector('#anytext'),
//       displayLength = document.querySelector('.display');
      
// textArea.addEventListener('input',()=> {
//     displayLength.textContent = textArea.value.length
// })
      

// 9. Password Visibility
// Create a password field with a show/hide password button.
// Sol :
// const passField = document.querySelector('#passwordField'),
//       btn = document.querySelector('.btn');
      

// btn.addEventListener('click', () => {

//     if(passField.type === "password"){
//         passField.type = "text"
//         btn.textContent = "Hide"
//     } else{
//         passField.type = "password"
//         btn.textContent = "Show"
//     }

// })
      

// 10. Live Input Preview
// Display the input field's text inside a paragraph in real time.
// Sol :
// const username = document.querySelector("#username");
// const preview = document.querySelector("#preview");

// username.addEventListener("input", () => {
//   preview.textContent = username.value || "Your name will appear here";
// });
      



// Level 2: DOM + Event Logic (11–20)
// --------------------------------->


// 11. Simple Counter
// Create increment, decrement and reset buttons.
// Sol :
// const myNum = document.querySelector('.myNum'),
//       increment = document.querySelector('.increment'),
//       decrement = document.querySelector('.decrement'),
//       reset = document.querySelector('.reset');
      

// let num = 0;

// myNum.textContent = `${num}`;

// increment.addEventListener('click',(e) => {
//     num += 1;
//     myNum.textContent = `${num}`;
// })

// decrement.addEventListener('click',(e) => {
//     num -= 1;
//     myNum.textContent = `${num}`;
// })

// reset.addEventListener('click',(e) => {
//     num = 0;
//     myNum.textContent = `${num}`
// })
      

// 12. Like Button
// Increase the like count every time the user clicks the button.
// Sol :
// const number = document.querySelector('.myNum'),
//       btn = document.querySelector('.likeBtn');
    
// let newNum = 0      

// btn.addEventListener('click', () => {
//     newNum++;
//     number.textContent = `${newNum}`;
// })
      
// ----> AI Suggested ----->
// let likes = 0;
// let isLiked = false;

// const likeBtn = document.querySelector("#likeBtn");
// const likesOutput = document.querySelector("#likes");

// likeBtn.addEventListener("click", () => {
//   if (isLiked) {
//     likes--;
//     isLiked = false;
//     likeBtn.textContent = "🤍 Like";
//   } else {
//     likes++;
//     isLiked = true;
//     likeBtn.textContent = "❤️ Liked";
//   }

//   likesOutput.textContent = likes;
// });


// 13. Form Validation
// Check whether name, email and password fields are empty.
// Sol :
// const usernameField = document.querySelector('.username'),
//       emailField = document.querySelector('.email'),
//       passField = document.querySelector('.password'),
//       submitBtn = document.querySelector('.btn'),
//       formSection = document.querySelector('form');

// formSection.addEventListener('submit', (e) => {
//     e.preventDefault();

//     submitBtn.addEventListener('click', () => {
//         if(usernameField.value <= 0 && emailField.value <= 0 && passField.value <= 0){
//             alert('Every input Field is Empty')
//         }
//     })
    
// })
      

// 14. Password Validator
// Check whether a password contains at least 8 characters..
// Sol :      
// const usernameField = document.querySelector('.username'),
//       emailField = document.querySelector('.email'),
//       passField = document.querySelector('.password'),
//       submitBtn = document.querySelector('.btn'),
//       formSection = document.querySelector('form');
      


// formSection.addEventListener('submit', (e) => {
//     e.preventDefault();

//    submitBtn.addEventListener("click", () => {
//      if (passField.value.length < 8) {
//        alert('Your password is weak and less than eight digit');
//      } else if (
//        usernameField.value <= 0 &&
//        emailField.value <= 0 &&
//        passField.value <= 0
//      ) {
//        alert("Every input Field is Empty");
//      } else {
//        console.log("Form Submitted Successfully");
//      }
//    });

// })        

// const password = document.querySelector("#password");
// const message = document.querySelector("#message");

// password.addEventListener("input", () => {
//   const value = password.value;

//   if (value.length === 0) {
//     message.textContent = "";
//   } else if (value.length < 8) {
//     message.textContent = "Weak Password";
//   } else {
//     message.textContent = "Strong Password";
//   }
// });


// 15. Dynamic List
// Add user-entered items to an unordered list.
// Sol :  
// const inputField = document.querySelector('#item'),
//       btn = document.querySelector('.btn'),
//       ul = document.querySelector('#list');
      
// btn.addEventListener('click', () => {

//     let item = inputField.value
    
//     let li = document.createElement('li');
//     li.textContent = `${item}`

//     ul.appendChild(li);
//     inputField.value = "";

// })
      

// 16. Delete List Item
// Add a delete button to every newly created list item.
// Sol : 
// const inputField = document.querySelector('#item'),
//       btn = document.querySelector('.btn'),
//       ul = document.querySelector('#list');
      
// btn.addEventListener('click', () => {

//     let item = inputField.value
    
//     let li = document.createElement('li');
//     let h3 = document.createElement('h3');
//     let p = document.createElement('p');   
//     li.appendChild(h3);
//     li.appendChild(p);
//     p.textContent = `❌`
//     h3.textContent = `${item}`

//     ul.appendChild(li);
//     inputField.value = "";

// })


// 17. Select All Checkbox
// Select or deselect all checkboxes using one main checkbox.
// Sol : 
// const selectAll = document.querySelector("#selectAll");
// const items = document.querySelectorAll(".item");

// selectAll.addEventListener("change", () => {
//   items.forEach((item) => {
//     item.checked = selectAll.checked;
//   });
// });

// items.forEach((item) => {
//   item.addEventListener("change", () => {
//     selectAll.checked = [...items].every((item) => item.checked);
//   });
// });
    

// 18. Character Limit
// Allow only 100 characters and display remaining characters.
// Sol :
// const message = document.querySelector("#message");
// const remaining = document.querySelector("#remaining");

// message.addEventListener("input", () => {
//   remaining.textContent = 100 - message.value.length;
// });


// 19. Search Filter
// Filter a list of names according to the user's search input.
// Sol : 

// const names = [
//   "Ayush",
//   "Rahul",
//   "Aman",
//   "Rohit",
//   "Priya",
//   "Ankit"
// ];

// const search = document.querySelector("#search");
// const namesList = document.querySelector("#namesList");

// function displayNames(data) {
//   namesList.innerHTML = "";

//   data.forEach((name) => {
//     const li = document.createElement("li");
//     li.textContent = name;
//     namesList.append(li);
//   });
// }

// displayNames(names);

// search.addEventListener("input", () => {
//   const value = search.value.toLowerCase();

//   const filteredNames = names.filter((name) =>
//     name.toLowerCase().includes(value)
//   );

//   displayNames(filteredNames);
// });






























































































