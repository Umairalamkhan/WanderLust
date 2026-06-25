const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const {listingSchema}=require("../schema.js");
const ExpressError=require("../utils/ExpressError.js");
const Listing=require("../models/listing.js");
const {isLoggedIn, isOwner,validatelisting}=require("../middleware.js")

const listingController=require("../controllers/listing.js");
const multer=require("multer");
const {storage}=require("../cloudconfig.js");
const upload=multer({storage})



router.route("/")
    .get(wrapAsync(listingController.index)) //Index Route
    .post(isLoggedIn,validatelisting,upload.single("listing[image]"),wrapAsync(listingController.createListing));// Create Route

// NEW ROUTE (Place this first)
router.get("/new",isLoggedIn,listingController.renderNewForm);     

router.route("/:id")
    .get(wrapAsync(listingController.showListing))//Show Route
    .put(isLoggedIn,isOwner,upload.single("listing[image]"),validatelisting,wrapAsync(listingController.updateListing))// Update ROute
    .delete(isLoggedIn,isOwner,wrapAsync(listingController. destroyListing));//Delete Route

//EDIT ROUTE
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));

module.exports = router;