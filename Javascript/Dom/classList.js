let head=document.querySelector("h1")

head.classList.add("heading");
head.classList.remove("heading")

let box=document.querySelector("#box");
let btn=document.querySelector("#btn")
btn.addEventListener("click",()=>{
    box.classList.toggle("lpu")

})