//===============================================================using .then .catch==========================================================
// let promise1=fetch("https://fakestoreapi.com/products");

// promise1.then((response)=>{
//     console.log(response);
     
//     let promise2=response.json()   //this .json convert JSON to js Object

//     promise2.then((actualData)=>{
//         // console.log(actualData);
//         actualData.forEach((elem)=>{
//             console.log(elem.price);
//             console.log(elem.category);
            

//         })
        

//     })
// })

// .catch((reason)=>{
//     console.log(reason);
// })
//=============================================================================== using async await========================================================================

// let promise1=fetch("https://fakestoreapi.com/products");

async function handlePromise(){
    try{
        let response=await fetch("https://fakestoreapi.com/products")
        let actualData=await response.json();

        actualData.forEach((elem)=>{
            console.log(elem.price);
            console.log(elem.category);
            
            
        })
    }
    catch(error){
        console.log(error);
        
    }
}
handlePromise()