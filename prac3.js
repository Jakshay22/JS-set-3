//Qs1. Write a JavaScript program to get the first n elements of an array. [n can be any positive number].


let arr = [78, 67, 69, 90];
let n = Number(prompt("Enter a number"));

if (n> arr.length) {
    console.log("you exceeded the limit");
} else if (n > 0) {
   let result = arr.slice(0, n);
   console.log(result);
} else {
    console.log("Please write a valid number");
} 

//Qs2. Write a JavaScript program to get the last n elements of an array. [n can be any positive number].

let arr = [78, 67, 69, 90];
let n = Number(prompt("Enter a number"));

if (n> arr.length) {
    console.log("you exceeded the limit");
} else if (n > 0) {
   let result = arr.slice(-n);
   console.log(result);
} else {
    console.log("Please write a valid number");
}

//Qs3. Write a JavaScript program to check whether a string is blank or not.

let str = prompt("Enter any string:");

// Remove whitespaces
str = str.trim(); 

if (str === "") {
    console.log("The string is blank");
} else {
    console.log("The string is not blank");
}

//Qs4. Write a JavaScript program to test whether the character at the given (character) index is lower case.

let str = prompt ("Enter a string");
let index = Number(prompt("Enter an index"));

if ( index < 0 || index >= str.length){
    console.log("Invalid");
} else {
    let char = str[index];

    if ( char >= 'a' && char <= 'z'){
        console.log("it is lowecase");
    } else {
        console.log("it is not");
    }
}

//Qs5. Write a JavaScript program to strip leading and trailing spaces from a string.

let password = prompt("Enter your password");

let newPass = password.trim(); 
//trimStart() to remove spaces only from beginning and trimEnd() from ending

console.log(newPass);

//Qs6. Write a JavaScript program to check if an element exists in an array or not.

let arr = [2, 3, 4, 5, 6, 10];
let num = Number(prompt("Please enter a number you ean tot check :"));

let found = false;
for (let i= 0; i<arr.length; i++){
    if( arr[i] == num ){
        found = true;
        break;
    }
}
if(found){
    console.log("Exists");
} else {
    console.log("It doesnt");
}
