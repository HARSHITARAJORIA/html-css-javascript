// console.log("Order Placed");
// let swiggy=new Promise((resolve,reject)=>{
//     let isFoodPrepared=true;
//     setTimeout(()=>{
//         if(isFoodPrepared){
//             console.log("Food Delivered");
            
//         }
//         else{
//             console.log("Food not delivered");
            
//         }
//     },8000)
// })
// swiggy.then((value)=>{
//     console.log(value)
// })
// .catch((rejectedValue)=>{
//     console.log(rejectedValue);
    
// })
// console.log("Doing my work");

//.then.catchmethod==================================================
// console.log("Vishnu is waiting for the bus");
// let transport=new Promise((resolve,reject)=>{
//     let isBusArrived=false4c
//     setTimeout(()=>{
//         if(isBusArrived){
//             resolve({
//                 name:"Vishnu transport",
//                 busNo:"hdfd5s4s",
//                 status:"arrived"
//             })
//         }
//         else{
//             reject("Bus got delayed")
//         }
//     },5000)
// })
// transport.then((data)=>{
//     console.log(data.name)
//     console.log(data.busNo);
//     console.log(data.status);
    
    
// }).catch((reason)=>{
//     console.log(reason)
// })

// async await
// console.log("Vishnu is waiting for the bus");
// let transport=new Promise((resolve,reject)=>{
//     let isBusArrived=true
//     setTimeout(()=>{
//         if(isBusArrived){
//             resolve({
//                 name:"Vishnu transport",
//                 busNo:"hdfd5s4s",
//                 status:"arrived"
//             })
//         }
//         else{
//             reject("Bus got delayed")
//         }
//     },5000)
// })
// async function handlePromise() {
//     try{
//         let value=await transport
//         console.log(value);
        
//     } catch(error){
//         console.log(error);
        
//     }
    
// }
// handlePromise()
//================================================================================
console.log("Order Placed");
let swiggy=new Promise((resolve,reject)=>{
    let isFoodPrepared=false;
    setTimeout(()=>{
        if(isFoodPrepared){
            console.log("Food Delivered");
            
        }
        else{
            console.log("Food not delivered");
            
        }
    },8000)
})
async function handlePromise() {
    try{
        let value=await swiggy
        console.log(value)

    }
    catch(error){
        console.log(error);
        

    }
    
}



