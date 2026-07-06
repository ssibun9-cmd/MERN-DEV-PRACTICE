let demo=document.querySelector("#btn")
let currmode = "light"

let cm1=["black","white","red","blue"]

demo.addEventListener("click",()=>{
    if(currmode==="light"
        ||currmode==="blue"
    )
    {
        currmode="dark";
        document.querySelector("body").style.backgroundColor=cm1[0]
    } 
    else if(currmode==="dark")
       {
        currmode="white";
        document.querySelector("body").style.backgroundColor=cm1[1]
    }
    else if(currmode==="white")
    {
        currmode="red";
        document.querySelector("body").style.backgroundColor=cm1[2]
    }
    else{
        currmode="blue";
        document.querySelector("body").style.backgroundColor=cm1[3]
    }
    console.log(currmode)
    
})