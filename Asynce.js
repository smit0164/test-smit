function takeorder(drink) {
    return new Promise(function(resolve, reject) {
        if (drink === 'coffee') {
            resolve('order is received'); // Corrected spelling mistake
        } else {
            reject('order is rejected, we only provide coffee'); // Corrected spelling mistake and message
        }
    });
}

function processorder(order) {
    return new Promise(function(resolve) {
        console.log('order has been processed'); // Corrected message
        resolve(`${order} served at your table. Have a good day!`); // Corrected spelling mistakes and improved message
    });
}

async function serveOrder(){
    try{
        let order=await takeorder('coffee')
        console.log(order)
        let processordered=await processorder(order)
        console.log(processordered)
    }catch (error) {
         console.log(error)
    }
   

}
serveOrder()