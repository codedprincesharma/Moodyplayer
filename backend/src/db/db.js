const mongoose = require('mongoose')

function connectDb() {
  mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("connect to db")
    })
    .catch((error)=>{
      console.error('error to conacting to Mongodb:', error)
    })
}

module.exports = connectDb
