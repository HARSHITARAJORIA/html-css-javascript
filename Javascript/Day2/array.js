let students=["Harshita","Vishnu","Yatisha","Suman","Yatesh"];

students.forEach((ele)=>{
    console.log(`Hello ${ele} Good Morning 😎`);
    
})

let numbers=[1,2,3]

let res=numbers.map((ele)=>{
    console.log("this is map method");
    console.log("Calls for each and every element");

    return ele*2;
    
})
console.log("actural array"+numbers);
console.log("resultant array"+res);

// let price=[1,45,8,6,4,85]
// price.map((ele)=>{
//     let tax=30;
//     console.log(`total bill is ${tax+ele}`);
    

// })

let ages=[18,20,35,40,50,77]
let result=ages.filter((ele)=>{
    return ele>30
})
console.log(result)

let arr1=[1,2,3,4,5,6,7,8,9,10]
let resu=arr1.filter((ele)=>{
    return ele%2==0
})
console.log(resu);

let num=[1,2,3,4]
let resul=num.reduce((acc,value)=>{
    return acc+value;
},0);
console.log(resul);

// destructuring......
// let fruits=["mango","apple","guava","orange","carrot"]
// let[a,b,c,d,e,f,g]=fruits
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);
// console.log(f);
// console.log(g);

let details=["Headphone","Laptop","Shirt",[3500,5400,2500,2000],"shoes"]
let[a,b,c,[first,sec,third,fourth],d]=details

console.log(third);


let product={
    item:"Watch",
    price:5000,
    details:{
        location:"Agra",
        warrenty:2
    },
    brand:"fastrack",
    material:"steel"
}

let{item,price,details:{location,warrenty},brand,material}=product

console.log(warrenty);

//rest 
function flipkart(product1,...cart){
    console.log(product1);
    console.log(cart);
    
    
}
flipkart("shirt","shoes","watch","phone");

// spread
let detail={
    college:"LPU",
    training:"capgemini",
    duration:"1month 15 days"

}
let copiedObject={...detail}
console.log(copiedObject)

let nums=[474,506,7,8]
let copiednum=[101,...nums,500]
console.log(copiednum);












