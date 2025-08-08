//settimeout(cb)

function greet(){
    console.log('welcome to rajastan')
}

setTimeout(() => {
    console.log('welcome to gujarat')
}, 5000);
setTimeout(greet,2000)

//setinterval
function hello(){
    console.log('hello again')
}
let timer=setInterval(hello,2000)
setTimeout(()=>{
     clearInterval(timer)
},5000)

console.log('1'-2+3)
console.log(1+'2'+3)
console.log(1+2+'3')