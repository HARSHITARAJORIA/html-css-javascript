let count=0;
let inc=document.querySelector("#inc")
let dec=document.getElementById("decrease")
let reset=document.querySelector("#reset")
inc.addEventListener("click",()=>{
    let val=document.querySelector("#value")
    count++;
    val.innerText=count
})

dec.addEventListener("click",()=>{
    let val=document.querySelector("#value")
    if(count>0){
    count--;
    val.innerText=count
    }
})
reset.addEventListener("click",()=>{
    let val=document.querySelector("#value")
    count=0;
        val.innerText=count
    
})

