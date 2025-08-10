const mongoose = require('mongoose');

const mongoURL = "mongodb://127.0.0.1:27017/event-registration-database";

mongoose.connect(mongoURL);

const db = mongoose.connection;

db.on('connected',()=>{
    console.log("Connected to server");
});

db.on('disconnected',()=>{
    console.log("Disconnected to server");
});

db.on('error',(error)=>{
    console.log("Connection Error",error);
});

module.exports = db;

