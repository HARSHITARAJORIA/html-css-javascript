// console.log("Start")
// setInterval(()=>{
//     console.log("Example of set interval");
    
// },1000)
// console.log("ENd");

// let count=0;
// setInterval(()=>{
//     count++
//     console.log("Value of counter is: ",count);
    

// },1000)

// console.log("Time and date")
// setInterval(()=>{
//     // console.log(new Date())
//     // console.log(new Date().toLocaleDateString());
//     console.log(new Date().toLocaleTimeString());
    
    

// },1000)


// setInterval(()=>{
//     let count=0;
//     count++
//     console.log(count);
    
    

// },1000)


console.log("Timer started");
let count=0;
let id=setInterval(()=>{
    count++;
    console.log("Countdown: ",count);
    if(count==5){
        clearInterval(id)
    }
    
},1000)



