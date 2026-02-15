
const mongoose=require("mongoose");
const listing=require("../models/listing");
const initdata=require("./data.js");
const mongoose_url='mongodb://127.0.0.1:27017/WnaderLust';

async function main(){
    await mongoose.connect(mongoose_url);
}
main().then(()=>{
    console.log("connection sucessful");
}).catch((err) =>{
    console.log(err);
})

async function intialiseDB(){
    await listing.deleteMany({});
    await listing.insertMany(initdata.data);
    console.log("Database is initialised");
}
intialiseDB();
module.exports= intialiseDB;