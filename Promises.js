let myPromises=new Promise(function(resolve,reject){
     const a=5
     const b=5
     setTimeout(()=>{
          if(a===b){
            resolve('this two values are euqal')
          }else{
            reject('this are not equal')
          }
     },2000)
})

//pending state
console.log(myPromises)

//resolve state
myPromises.then(function(n){
    console.log(n)
})

//reject state
myPromises.catch(function(n){
    console.log(n)
})