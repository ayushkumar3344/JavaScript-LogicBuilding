// Revision About DOM Manupulatioon in Javascript ::
// ------------------------------------------->

const parent = document.querySelector('.parent');
// console.log(parent.children[1].innerHTML);

// for(let i=0 ; i<= parent.children.length ; i++){
//     console.log(parent.children[i].innerHTML);
// }

// parent.children[1].style.color = "Orange"

// // First Element Child Property --> IMP
// console.log(parent.firstElementChild);

// // First Element Child Property --> IMP
// console.log(parent.lastElementChild);


// const child = document.querySelector('.day');
// console.log(child);
// console.log(child.parentElement);
// console.log(child.nextElementSibling);


// Nodes In DOM Manupulation ::
// -------------->>

// console.log('NODES :', parent.childNodes);




// --------------------------------------------------------------------------------------->
// --------------------------------------------------------------------------------------->

// Now I Create the Element Using Javascript Only ::
// --->

// const div = document.createElement('div');
// console.log(div);

// div.className = "main"
// div.id = Math.floor(Math.random() * 10 + 1)
// div.setAttribute("title","generated-title")
// div.style.backgroundColor = "green";
// div.style.padding = "20px";
// div.innerText = "Hello, AyushBhai"
// div.style.borderRadius = '20px';

// document.body.appendChild(div)




// DOM (Document Object Model) --> 


// const addLanguage = (language) => {
//     const li = document.createElement('li');
//     li.innerHTML = `${language}`
//     const parentEl = document.querySelector('.language')
//     parentEl.appendChild(li)
// }

// addLanguage('Python')
// addLanguage('C++')
// addLanguage('Ruby')
// addLanguage('React Native')



// Edit -->
// const secondChild = document.querySelectorAll('li');
// // console.log(secondChild[1].innerHTML = "Node JavaScript");
// const newLi = document.createElement('li');
// newLi.innerText = "Mojo"
// secondChild[1].replaceWith(newLi)


// Remove -->
// const ruby = document.querySelectorAll('li')
// ruby[1].remove()



















































