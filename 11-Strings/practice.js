// +++++++++++++ String Practice +++++++++++++++

// const college = "Vikram Batra college Palampur";

// const fullName = new String("Ayush Kumar");
// let sureName = "Thakur"


// console.log(college.__proto__);

// console.log(fullName.at(7));
// console.log(fullName.charAt(3));
// console.log(fullName.charCodeAt(9));
// console.log(fullName.codePointAt(1));
// console.log(fullName.concat(sureName));
// console.log(fullName.endsWith('Kumar'));



// 1> length Method ---------->
// const yourName = String(prompt('Enter anything here :'));
// console.log(yourName.__proto__);
// console.log(yourName.length);



// 2> toUpperCase Method ---------->
// const universityName = "Rayatbara University";
// console.log(universityName.toUpperCase());



// 3> toLowerCase Method ---------->
// const fullName = "AYUSH KUMAR YADAV"
// console.log(fullName.toLowerCase());



// 4> trim Method ---------->
// let yourName = "    priyanka Chopda";
// console.log(yourName);
// console.log(yourName.trim());



// 5> includes Method ---------->
// const gmailID = "kumarayush8117@gmail.com";
// console.log(gmailID);
// console.log(gmailID.includes('@') , gmailID.includes('.'));



// 6> indexOf() Method ---------->
// const passwordID = "ayush@26072004";
// console.log(passwordID);
// console.log(passwordID.indexOf('@'));
// console.log(passwordID.indexOf('7'));



// 7> lastIndexOf() Method ---------->
// const cityName = "Palampur";
// console.log(cityName);
// console.log(cityName.lastIndexOf('p'));



// 8> charAt() Method ---------->
// const stateName = "Himachal Pradesh"
// console.log(stateName);
// console.log(stateName.charAt('1'));



// 9> at() Method ---------->
// const stateName = "Himachal Pradesh"
// console.log(stateName);
// console.log(stateName.at('-7'));



// 10> slice() Method ---------->
// const cityName = "Himachal Pradesh"
// console.log(cityName);
// console.log(cityName.slice('0','5'));



// 11> substring() Method ---------->
// const stateName = "Himachal Pradesh"
// console.log(stateName);
// console.log(stateName.substring('0','5'));



// 12> replace() Method ---------->
// const schoolName = "Shivalik School";
// console.log(schoolName);
// console.log(schoolName.replace('valik','walie'));



// 13> replaceAll() Method ---------->
// const fullName = "aditya";
// console.log(fullName);
// console.log(fullName.replaceAll('a','p'));



// 14> split() Method ---------->
// const sentence = "How are you brother?"
// console.log(sentence);
// console.log(sentence.split(' '));



// 14> concat() Method ---------->
// const firstName = "Ayush"
// const lastName = " Kumar"
// console.log(firstName);
// console.log(firstName.concat(lastName));



// 15> startsWith() Method ---------->
// const courseName = "Masters in computer applications";
// console.log(courseName);
// console.log(courseName.startsWith('Masters'));



// 16> endsWith() Method ---------->
// const courseName = "Masters in computer applications";
// console.log(courseName);
// console.log(courseName.endsWith('tions'));



// 17> repeat() Method ---------->
// const courseName = "MCA ";
// console.log(courseName.repeat(6));




// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++


// #PRACTICE TASKS OF STRING ------------->
 



// 🟢 Beginner Level ------------->



// 1> Example : Find the length of the string "JavaScript is amazing".
// Solution :
// const sentence = "JavaScript is amazing";
// console.log(sentence.length); // 21


// 2> Example : Convert "hello world" into uppercase..
// Solution :
// const data = "hello world";
// console.log(data.toUpperCase());


// 3> Example : Convert "JAVASCRIPT IS FUN" into lowercase.
// Solution :
// const sentence = "JAVASCRIPT IS FUN";
// console.log(sentence.toLowerCase());


// 4> Example : Remove the extra spaces from " Hello JavaScript ".
// Solution :
// const language = " Hello JavaScript ";
// console.log(language);
// console.log(language.trim());


// 5> Example : Check whether "I love JavaScript" contains the word "JavaScript".
// Solution :
// const content = "I love JavaScript";
// console.log(content);
// console.log(content.includes("JavaScript"));


// 6> Example : Check whether "frontend developer" starts with "frontend".
// Solution :
// const content = "frontend developer";
// console.log(content);
// console.log(content.startsWith('frontend'));


// 7> Example : Check whether "myresume.pdf" ends with ".pdf".
// Solution :
// const fileName = "myresume.pdf";
// console.log(fileName);
// console.log(fileName.endsWith('.pdf'));



// 🟡 Intermediate Level ------------------>


// 1> Example : Find the index of "Developer" in "JavaScript Developer".
// Solution :
// const languageName = "JavaScript Developer";
// console.log(languageName);
// console.log(languageName.indexOf('Developer'));


// 2> Example : Find the first and last character of "Hello World".
// Solution :
// const data = "Hello World";
// console.log(data);
// console.log(data.charAt('0'));
// console.log(data.charAt('10'));


// 3> Example : Extract "JavaScript" from "JavaScript is a programming language" using slice().
// Solution :
// const sentence = "JavaScript is a programming language";
// console.log(sentence);
// console.log(sentence.slice('0','10'));


// 4> Example : Extract "Developer" from "Frontend Developer" using substring().
// Solution :
// const developerRole = "Frontend Developer";
// console.log(developerRole);
// console.log(developerRole.substring('9','18'));


// 5> Example : "I love Python" ko "I love JavaScript" mein convert karo using replace().
// Solution :
// const data = "I love Python";
// console.log(data);
// console.log(data.replace('Python','JavaScript'));


// 6> Example : "JavaScript is easy. JavaScript is powerful." mein saare JavaScript words ko "JS" se replace karo.
// Solution :
// const data = "JavaScript is easy. JavaScript is powerful."
// console.log(data);
// console.log(data.replaceAll('JavaScript','JS'));


// 7> Example : "apple,banana,mango,orange" ko ek array of fruits mein convert karo using split().
// Solution :
// const fruits = "apple,banana,mango,orange";
// console.log(fruits);
// console.log(fruits.split(','));


// 8> Example : Ek array ["HTML", "CSS", "JavaScript"] ko ek single string mein convert karo using join().
// Solution :
// const fruitArray = ["HTML", "CSS", "JavaScript"];
// console.log(fruitArray);
// console.log(fruitArray.join(" "));



// 🔴 Challenge Level ---------------------------------->


// 1> Example : Remove the extra spaces from " Ayush Kumar " and then convert the result to uppercase.
// Solution :
// const fullName = " Ayush Kumar ";
// console.log(fullName);
// console.log(fullName.trim().toUpperCase());


// 2> Example : For the string "I am learning JavaScript", check:
// Does it contain "JavaScript"?
// Does it start with "I"?
// Does it end with "Script"?
// Solution :
// const sentence = "I am learning JavaScript"
// console.log(sentence.__proto__);
// console.log(sentence.includes('JavaScript'));
// console.log(sentence.startsWith('I'));
// console.log(sentence.endsWith('Script'));


// 3> Example : Convert "hello javascript developer" into "HELLO JAVASCRIPT DEVELOPER".
// Solution :
// const sentence = "hello javascript developer";
// console.log(sentence);
// console.log(sentence.toUpperCase());


// 4> Example : Convert "HTML CSS JavaScript React Node" into an array of individual words and print each word separately.
// Solution :
// const data = "HTML CSS JavaScript React Node";
// console.log(data);
// console.log(data.split(' '));


// 5> Example : Final Challenge:
// Take a sentence from the user using prompt() and:
// -> Find the total number of characters.
// -> Convert it to uppercase.
// -> Convert it to lowercase.
// -> Print the first character.
// -> Print the last character.
// -> Check whether it contains "JavaScript".
// -> Remove all spaces.
// -> Convert the sentence into an array of words.
// -> Find the total number of words.

// Solution :->
// const userResponse = new String(prompt('Enter your feedback here :'))
// console.log(userResponse);
// console.log(userResponse.length);
// console.log(userResponse.toUpperCase());
// console.log(userResponse.toLowerCase());
// console.log(userResponse.charAt(0));
// console.log(userResponse.at(-1));
// console.log(userResponse.includes('JavaScript'));
// console.log(userResponse.trim());
// console.log(userResponse.split(' '));
// console.log(userResponse);





// Practice String Methods :
// ---------------------->


// length
// const userName = "Keshav Mishra";

// console.log(userName.length);
// console.log(userName.toUpperCase());
// console.log(userName.toLowerCase());


// trim
// let user = "                    Rahul Chaturvedi     ";
// console.log(user);
// console.log(user.trim());
// console.log(user.trimStart());
// console.log(user.trimEnd());


// Searching Methods of String ->
// let userEmail = "kumarayush8117@gmail.com";
// console.log(userEmail.includes('ayush'));
// console.log(userEmail.indexOf("g"));
// console.log(userEmail.charAt(4));


// let userName = "Vishu Thakur";
// console.log(userName.startsWith('Vi'));
// console.log(userName.endsWith('ur'));
// console.log(userName.indexOf('h'));


// Extracting And Splitting ->
// const fullName = "Sourabh,Rahul,Shivam";
// console.log(fullName.slice(0,7));
// console.log(fullName.split(','));
// console.log(fullName.at(-3));



// Replace Words ->
// const sentence = "hye Rakesh, hye";
// console.log(sentence.replace('hye','Hello'));
// console.log(sentence.replaceAll('hye','Hello'));


// const id = "8";
// console.log(id.padStart(3,"0"));
// console.log(id.padEnd(3,"0"));





























