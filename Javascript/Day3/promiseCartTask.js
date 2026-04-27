async function handleFetch() {
    try{
        let response=await fetch("https://fakestoreapi.com/products");
        let actualData=await response.json()
        console.log(actualData)

        
        let body=document.querySelector("#main")
        
        actualData.forEach((elem)=>{
            let div=document.createElement("div")
            let img=document.createElement("img")
            img.setAttribute("src",elem.image)

            let category=document.createElement("p")
            category.innerText=`Category: ${elem.category}`
            let price=document.createElement("p")
            price.innerText=`Price: ${elem.price}`

            


            let ratingText=document.createElement("p")
            ratingText.innerText="Rating: ";
            let rating=document.createElement("ul")
            
            let rate=document.createElement("li")
            rate.innerText=`Rate: ${elem.rating.rate}`
            let count=document.createElement("li")
            count.innerText=`Count: ${elem.rating.count}`

            let btn=document.createElement("button")
            btn.textContent="Buy Now"
            rating.append(rate)


            div.append(img,category,price,ratingText,rating,btn);
            body.append(div)

            


        })
    }
    catch(error){
        console.log(error);
        
    }
    
    
}
handleFetch()

