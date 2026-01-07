const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image:{
       type: String,
       default: 
        "https://unsplash.com/photos/snowy-forest-with-mist-rising-from-the-ground-5KsdEQtfmOw",
       set: (v) => 
        v === "" 
       ? "https://unsplash.com/photos/snowy-forest-with-mist-rising-from-the-ground-5KsdEQtfmOw"
       : v,
     },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;