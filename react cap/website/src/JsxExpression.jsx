import React from 'react'

const JsxExpression = () => {
    let name="Harshita"
    let training="Capgemini"
    let birthYear=2004;
    let details={
        name:"harshita",
        city:"Agra"
    }
    let cityName=["Agra","Gaziabad","Pune","Vizag"]
    let skills=["Java","React","JavaScript","Spring","HTML","CSS"]
    function greeting(){
        return "Good Morning🥹😘🍨"
    }
    let isRaining=false
    let num1=10
    let num2=20
  return (
    <div>
        <h1>Name: {name}</h1>
        <h1>Company: {training}</h1>
        <h1>Birth Year: {2026-birthYear}</h1>
        <h1>{details.city}</h1>

        {cityName.map((elem,idx)=>{
            return(
                
                    <h1 key={idx}>{elem}</h1>
                
            )
        })}

        {
            skills.map((elem,idx)=>{
                return(
                    <h2 key={idx}>Skill{idx+1}: {elem}</h2>
                )
            })
        }
        {greeting()}
        <br />
        {isRaining?<b>Directly Go to Home🍕</b>: <b>Go to Movie🍿🎉</b>}
        <h1>The Sum of {num1} and {num2} is: {num1+num2}</h1>
      
    </div>
  )
}

export default JsxExpression
