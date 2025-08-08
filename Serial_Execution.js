
const fs=require('fs')

console.log('first line')
fs.readFile('one.txt',cb1)

function cb1(err,data){
    if(err){
        console.log(err)
    }
    console.log(data.toString())
    fs.readFile('two.txt',cb2)//we have  to  put this staement inside a callback function 1
    
}


function cb2(err,data){
    if(err){
        console.log(err)
    }
    console.log(data.toString())
}

console.log('second line')
