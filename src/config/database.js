const mongoose = require('mongoose')

function connectToDb(){
    mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log('database connected succ')
    })
}


module.exports = connectToDb 