const express=require("express");
const app=express();
const mongoose = require('mongoose');
const listing =require("./models/listing");
const Database=require("./init/initialise");
const path=require("path");
const methodOverride=require("method-override");
const   engine = require('ejs-mate');

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.set(express.urlencoded({extended:true}));
app.engine('ejs', engine);
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

//connecting to database
const mongoose_url='mongodb://127.0.0.1:27017/WnaderLust';
async function main(){
    await mongoose.connect(mongoose_url);
}
main().then(()=>{
    console.log("connection sucessful");
}).catch((err) =>{
    console.log(err);
})
app.get("/",(req,res)=>{
    res.send("THIS IS HOME PAGE");
})
//listing page
app.get("/listings",async(req,res)=>{
const alldata=await listing.find({});
res.render("listing/home.ejs",{alldata});
});
//Create new listing route
app.get("/listings/new_listing",(req,res)=>{
res.render("listing/new_listing.ejs");
})
//save new listing to DB and redirect to home page
app.post("/listings",async(req,res)=>{
    const newlisting=new listing(req.body.listing);
    await newlisting.save();
    res.redirect("/listings");

})
// ignore favicon requests(suggested by chatGPT idk about this line)
app.get('/favicon.ico', (req, res) => res.status(204).end());

// show page/route
app.get("/listings/:id",async(req,res)=>{
    const{id}=req.params;
    const document= await listing.findById(id)
    res.render("listing/Show.ejs",{document});
})
//edit route
app.get("/listings/:id/edit",async(req,res)=>{
     const{id}=req.params;
    const document= await listing.findById(id)
    res.render("listing/edit.ejs",{document});
})
//update route
app.put("/listings/:id",async(req,res)=>{
       const{id}=req.params;
   await listing.findByIdAndUpdate(id,{...req.body.listing});
  res.redirect(`${id}`);

})
//delete route
app.delete("/listings/:id",async(req,res)=>{
       const{id}=req.params;
       await listing.findByIdAndDelete(id);
       res.redirect("/listings");
})

app.listen("8080",()=>{
    console.log("server is listening on port 8080");
})