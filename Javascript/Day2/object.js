let details={
    fname:"Harshita",
    lname:"Rajoria",
    age:22,
    colle2ge:"lpu",
    "1contact":9389203288,
    "#@$%#^@*Location":"AGRA",
    salary:undefined,
    pincode:282007,
    hobbies:["cooking","playing","enjoying"],
    address:{
        city:"Agra",
        state:"UP"
    }


}
details.isMarried=false;  // adding new property
delete details.hobbies;   //deleting existing property
details.salary=null;      //updating property
console.log(details);
console.log(details.fname);
console.log(details.colle2ge)
console.log(details["1contact"]);
console.log(details["#@$%#^@*Location"])
// console.log(details.hobbies[2]);
console.log(details.address.city);

console.log(Object.keys(details))
;
console.log(Object.values(details))
console.log(Object.entries(details));

let training={
    course:"Java full stack",
    year:"final year",
    details:{
        techologies:["java","sql","React"],
        duration: 6,
        timing:"9-5",
        salarydetails:{
            salary:0,
            hasholidays:false,
            mentalhealth:undefined
        }
    }
}
console.log(training);

let emp={
    name:"harshita",
    company:"Global Logic",
    salary:"7 LPA",
    state:"UP",
    mood:function(){
        console.log("Happy mode.....");
    }

}


emp.mood();

// Object.freeze(emp);
// emp.company="Capgemini";
// delete emp.company;
// emp.hobbies="playing";

Object.seal(emp)
emp.name="Harshita Rajoria";
delete emp.company;
emp.hobbies="playing";
console.log(emp);












