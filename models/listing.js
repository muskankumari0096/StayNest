const mongoose=require("mongoose");
const listingSchema=new mongoose.Schema({
    title:String,
    description:String,
    image:{
        type:String,
        default:"https://www.dreamstime.com/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available-image235041328:v",
    
        set: (v)=>v===" " ? "https://www.dreamstime.com/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available-image235041328:v":v
    },
    price:Number,
    location:String,
    country:String
});

const listing=mongoose.model("listing",listingSchema);
module.exports=listing;