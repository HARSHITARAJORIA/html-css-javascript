let price:number;
price=799;
console.log(price);

let product:string;
product="HeadPhones";
console.log(product);

let isStudent:boolean;
isStudent=true;
console.log(isStudent);

let address:undefined;
address=undefined
console.log(address);

let salary:null
salary=null
console.log(salary);

let transactionId:bigint
transactionId=39n;
console.log(transactionId);

let user1:Symbol
user1=Symbol("Ram")
console.log(user1);

let num1:bigint
let num2:bigint

num1=10n
num2=20n
console.log(num1+num2);

let rollno:number[]=[1,8,5]
console.log(rollno);

let branches:string[]=["CSE","ECE"]
console.log(branches)

let mixed:(number|string|boolean)[]=["Harshita",1224044,true]
console.log(mixed);

let details:{name:string,age:number,address:{city:string}}={
    name:"Harshita",
    age:20,
    address:{
        city:"Agra"
    }
}
console.log(details);

function naming(stu1:string,rollno:number){
    console.log(stu1);
    console.log(rollno);
}
naming("Harshita",12224044)

function add(num1:number,num2:number):number{
    return num1+num2;
}
console.log(add(1,2));


let canteen:any;
canteen="tea"
canteen=15
canteen=true
canteen=null

// tuple-fixed order
let tupleexample:[name:string,age:number,isEmployee:boolean]=["Kalam",20,true]
console.log(tupleexample);

//literals
let emotions:"happy"|"sad"|"angry"|"shy"
emotions="angry"
console.log(emotions);


function sayHello():void{
    console.log("I am saying hello");
    
}
sayHello()

//unknown
let mess:unknown
mess="Hello"
mess=40
mess="harshita rajoria"

if(typeof mess==="string"){
    console.log(mess.toUpperCase());
    
}
else{
    console.log(mess)
}

//optional parameter

function lunchBreak(time:number,day?:string){
    console.log(time);
    console.log(day);
    
    
}
lunchBreak(1)

function fun(mood:string="smile"){
    console.log(mood);
    
}
fun("angry")

let a=(college:string,buildingno:number,isCollegeGood:boolean):string=>{
    console.log(college);
    console.log(buildingno);
    console.log(isCollegeGood);

    return "bye"
    
    
    
}
console.log(a("LPU",38,false));

function chitchat(...rest:string[]){
    console.log(rest);
}
chitchat("Hiii","Hello","Byee","Good night");

function chitchat1(...rest:number[]){
    console.log(rest);
    
}
chitchat1(1,2,7,9,8,6,4,3,5)

function chitchat2(...rest:(string|number)[]){
    console.log(rest);
    
}
chitchat2("Hiiii","Hello",1,7,9,6,8)

// Interface

interface user{
     name:string,
    readonly rollno:number,
    city:string

}
let student1:user={
    name:"Harshita",
    rollno:21,
    city:"Agra"
}
let student2:user={
     name:"Vishnu",
    rollno:10,
    city:"Agra"
}
console.log(student1);
console.log(student2);

student2.name="Vishnu Rajoria"
console.log(student1);
console.log(student2);

function f5(rating:string|number){
    if(typeof rating==="string"){
        console.log(rating.toUpperCase());
        
    }
    else{
        console.log(rating);
        
    }
}
f5(50)
















