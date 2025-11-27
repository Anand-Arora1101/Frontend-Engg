// JavaScript is a programming language which is synchronous & single threaded. (i.e., it executes line of code at a time)
// Not like other programming languages. Semi-colon is not mandatory.Using JavaScript is easy, but its execution is so complex.

//console.log("Hello World") //print statement

//There are 2 types of datatypes :-
//1. Primitive Datatype - String, Integers, Boolean, Null & Undefined. They are stored in Stack Memory [LIFO].
//2. Non-Primitive Datatype - Arrays, Objects, Symbols & functions. They are stored in Heap Memory.

//let,var & const

//var a = 16;  //declaration & assignment
//console.log(a);  //printing the value of a 

//Difference B/W let, var & const

// var a; //declaration
// a = 20; //assignment
// var a; //redeclaration
// a = 30; //reassignment
// console.log(a);

// let a; //declaring the variable
// a = 30; //assigning value
// // let a; //reclaration the variable is not possible
// a = 50; //reassigning the variable is possible
// console.lo(a);

// const c = 30;
// //const c; //redeclaration is not possible
// c = 50; //reassign is also not possible
// console.log(c);

// # WAP to add your full name --->

// let fName = "ANAND";
// let lName = "ARORA";
// let fullname = fName + " "+ lName;
// console.log(fullname);

//WAP to add the numbers --->

// let Fdigit = 10;
// let Sdigit = 20;
// let add = Fdigit + Sdigit;
// console.log(add);

//WAP to do Dynamic typing in string --->

// let realName = "ANAND ARORA";
// let otherName = realName;
//     otherName = "KRISHNA ARORA";
// console.log(realName);
// console.log(otherName);

//WAP to do Dynamic typing in list containing string --->

// let arr = [20, 30, "ANAND", true];
// let newarr = arr;
//     newarr[2] = "KRISHNA";
// console.log(arr);
// console.log(newarr);

//1.
// function function_name(){
//     console.log("The most basic way of declaring a function")
// }
//function_name(); //calling the function

//2.
// const function_name = function(){
//     console.log("This is the better way")
// }
// function_name();

3. //Arrow function (Introduced with E56)
// const function_name = () =>{
//     console.log("The most important functional syntax in JavaScript")
// }
// function_name();