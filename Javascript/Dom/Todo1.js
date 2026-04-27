let add=document.querySelector("#btn")

add.addEventListener("click",()=>{
    let value1=document.querySelector("#input").value
    if(value1===""){
        alert("Please enter a task in Todo List")
    }

    
    let li=document.createElement("li")
    let delbtn=document.createElement("button")
    li.textContent=value1
    delbtn.textContent="delete"
    delbtn.classList.add("del-btn")
    delbtn.addEventListener("click",()=>{
        li.remove();
    })
    li.appendChild(delbtn)


    
    let list=document.querySelector("#items")

    list.appendChild(li);
    value1.value="";



})