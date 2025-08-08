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

// Chain the promises properly
takeorder('coffee')
    .then(function(orderReceived) {
        console.log(orderReceived); // Log the order received message
        return processorder(orderReceived); // Return the promise from processorder
    })
    .then(function(orderProcessed) {
        console.log(orderProcessed); // Log the final processed order message
    })
    .catch(function(error) {
        console.error(error); // Catch and log any errors
    });
//this procees is known as chaining of process
