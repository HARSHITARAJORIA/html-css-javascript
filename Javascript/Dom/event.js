function handleClick(){
    let h1=document.querySelector("h1")
    h1.style.color="blue"
}

let btn2=document.querySelector("#btn2")
btn2.onclick=()=>{
    let h2=document.querySelector("h2")
    h2.style.color="pink"
}

let btn3=document.querySelector("#btn3")
btn3.addEventListener("click",()=>{
    let h3=document.querySelector("h3")
    h3.style.color="red"
})

function fun1(){
    console.log("first")
}
function fun2(){
    console.log("second");
    
}

let btn4=document.querySelector("#btn4")
btn4.addEventListener("click",()=>{
    console.log("first");
    
})
btn4.addEventListener("click",()=>{
    console.log("second");
    
})

let input=document.querySelector("input")
input.addEventListener("input",()=>{
    let h2=document.querySelector("#heading")
    h2.innerText=input.value
})

