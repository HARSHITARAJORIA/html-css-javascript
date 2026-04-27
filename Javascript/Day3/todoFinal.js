let add=document.getElementById("add")
let del=document.getElementById("del")
let val=document.getElementById("value")
let ul=document.querySelector("ul")
let rem=document.getElementById("remove")
add.addEventListener("click",()=>{
    if(val.value==""){
        alert("type to kar")
    }
    else{

        let li=document.createElement("li")
        li.innerText=val.value
        ul.appendChild(li)
        val.value=""
    }
})
del.addEventListener("click",()=>{
    ul.lastElementChild.remove()
})

rem.addEventListener("click",()=>{
    ul.innerText=""
})