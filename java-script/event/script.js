let demo=document.querySelector("#btn")
demo.onclick=(e) =>{
    // console.log("click me 1 time")
    console.log(e)
    console.log(e.type)
    console.log(e.target)
}

let demo1=document.querySelector("#btn1")
demo1.ondblclick =() =>{
    console.log("Click me 2 times")
}

let demo2=document.querySelector("#para")
demo2.onmouseover =() => {
    console.log("I am inside the box")
}