let a=document.querySelector("p")
// console.log(a.innerText);
// console.log(a.textContent);

a.innerHTML="<i>Very less people today <mark>Hiii everyone</mark></i>"

let heading=document.querySelector("h1")
heading.style.color="white"
heading.style.backgroundColor="Blue"
heading.style.fontSize="40px"
heading.style.padding="20px"
heading.style.textShadow="2px 3px 2px yellow"

// changing attttribute
let image=document.querySelector("img")
image.setAttribute("src","img5.jpeg")
console.log(image.getAttribute("src"));
// image.removeAttribute("src")


// appending a tag by appendchild

let h2=document.createElement("h2")
h2.innerText="Creating a tag and inserting into the body";
let h3=document.createElement("h3")
h3.innerText="Creating one more tag";
let body=document.body;
body.appendChild(h2)
body.appendChild(h3)
console.log(body);

let div=document.querySelector("div");
let h4=document.createElement("h4");
h4.innerText="Break time"
div.appendChild(h4)

// by append
let d=document.querySelector("#d")
let i=document.createElement("i")
i.innerText="Hello my name is harshita"
let b=document.createElement("b")
let br=document.createElement("br")
let h6=document.createElement("h6")
h6.innerText="I am preappend"
b.innerText="I am from Agra UttarPradesh"

d.append(i,br,b,"Some More text")
d.prepend(h6)









