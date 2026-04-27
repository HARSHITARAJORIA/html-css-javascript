let form=document.querySelector("#submit")
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    let inpvalue=document.querySelector("#name").value
    if(inpvalue==""){
        alert("field should not be empty..")
    }
    else{
    console.log("form submitted: "+inpvalue)
    document.querySelector("#name").value=""
    }

})

let btn=document.querySelector("#btn1")
btn.addEventListener("mouseover",()=>{
    let body=document.body
    body.style.background="pink"
    body.style.color="black"
})
btn.addEventListener("mouseout",()=>{
    let body=document.body
    body.style.background="skyblue"
    body.style.color="black"
})

let focus=document.querySelector("#focusinput")
focus.addEventListener("focus",()=>{
    document.querySelector("#focusinput").style.background="grey"
})

focus.addEventListener("blur",()=>{
    document.querySelector("#focusinput").style.background="yellow"
})

focus.addEventListener("keydown",(e)=>{
    console.log("key pressed: ",e.key)
})



