const mongoose = require('mongoose');
const  { MONGODB_URI } = require('./serverConfig.js');

const connectDb = async function () {
     await mongoose.connect(MONGODB_URI).then((con)=>{
        console.log("Database is connected",con.connect); 
     }).catch((err)=>{
        console.log("Database not connected");
        console.error(err);
        
     })
}

module.exports = connectDb;