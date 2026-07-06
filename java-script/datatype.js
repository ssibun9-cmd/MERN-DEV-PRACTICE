// number
 let a = 35
 console.log(typeof(a)) 

 //String
 let b = "ben stokes"
 console.log(typeof(b)) 

//  Boolean

let c =true
console.log(typeof(c)) 

//bigInt
let d = 657n
console.log(typeof(d)) 

// undefined
let e 
console.log(typeof(e)) 

// null
let f = null
console.log(typeof(f)) 

// Symbol
let g =Symbol("hello") // It is unique,used to create hidden or private property,It's useful in large application
console.log(g) 
console.log(typeof(g)) 
console.log(g.description) //prints Hello


const sym1 = Symbol(23)

const sym2 = sym1
console.log(sym1 === sym2)