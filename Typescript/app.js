"use strict";
let price;
price = 799;
console.log(price);
let product;
product = "HeadPhones";
console.log(product);
let isStudent;
isStudent = true;
console.log(isStudent);
let address;
address = undefined;
console.log(address);
let salary = null;
salary = null;
console.log(salary);
let transactionId;
transactionId = 39n;
console.log(transactionId);
let user1;
user1 = Symbol("Ram");
console.log(user1);
let num1;
let num2;
num1 = 10n;
num2 = 20n;
console.log(num1 + num2);
let rollno = [1, 8, 5];
console.log(rollno);
let branches = ["CSE", "ECE"];
console.log(branches);
let mixed = ["Harshita", 1224044, true];
console.log(mixed);
let details = {
    name: "Harshita",
    age: 20,
    address: {
        city: "Agra"
    }
};
console.log(details);
function naming(stu1, rollno) {
    console.log(stu1);
    console.log(rollno);
}
naming("Harshita", 12224044);
function add(num1, num2) {
    return num1 + num2;
}
console.log(add(1, 2));
let canteen;
canteen = "tea";
canteen = 15;
canteen = true;
canteen = null;
// tuple-fixed order
let tupleexample = ["Kalam", 20, true];
console.log(tupleexample);
//literals
let emotions;
emotions = "angry";
console.log(emotions);
function sayHello() {
    console.log("I am saying hello");
}
sayHello();
//unknown
let mess;
mess = "Hello";
mess = 40;
mess = "harshita rajoria";
if (typeof mess === "string") {
    console.log(mess.toUpperCase());
}
else {
    console.log(mess);
}
//optional parameter
function lunchBreak(time, day) {
    console.log(time);
    console.log(day);
}
lunchBreak(1);
function fun(mood = "smile") {
    console.log(mood);
}
fun("angry");
let a = (college, buildingno, isCollegeGood) => {
    console.log(college);
    console.log(buildingno);
    console.log(isCollegeGood);
    return "bye";
};
console.log(a("LPU", 38, false));
function chitchat(...rest) {
    console.log(rest);
}
chitchat("Hiii", "Hello", "Byee", "Good night");
function chitchat1(...rest) {
    console.log(rest);
}
chitchat1(1, 2, 7, 9, 8, 6, 4, 3, 5);
function chitchat2(...rest) {
    console.log(rest);
}
chitchat2("Hiiii", "Hello", 1, 7, 9, 6, 8);
let student1 = {
    name: "Harshita",
    rollno: 21,
    city: "Agra"
};
let student2 = {
    name: "Vishnu",
    rollno: 10,
    city: "Agra"
};
console.log(student1);
console.log(student2);
student2.name = "Vishnu Rajoria";
console.log(student1);
console.log(student2);
function f5(rating) {
    if (typeof rating === "string") {
        console.log(rating.toUpperCase());
    }
    else {
        console.log(rating);
    }
}
f5(50);
