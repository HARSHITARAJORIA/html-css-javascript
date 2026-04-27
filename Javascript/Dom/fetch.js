

async function handlePromise() {
    try{
        let response=await fetch("https://fakestoreapi.com/products");
        let actualData=await response.json();
        let body=document.body
        actualData.forEach((elem,idx)=>{
            
            let p1=document.createElement("p");
            let p2=document.createElement("p");
            let div=document.createElement("div")
            let br=document.createElement("br")

            p1.innerText=`Price of Product ${idx} is ${elem.price}`
            p2.innerText=`Category of Product ${idx} is ${elem.category}`
            div.append(p1,br,p2)

            body.appendChild(div)

            

        })
        



    }
    catch(error){

    }

    
}
handlePromise();