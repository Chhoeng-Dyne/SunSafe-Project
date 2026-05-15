import express from  "express";
import {getUV} from "../services/uvService.js";

const router = express.Router();

//Dashboard
router.get("/", async(req, res) => {
  try {
    const lat = req.query.lat || 11.5564; //default value of latitude in Phnom Penh
    const lng = req.query.lng || 104.9282; //default value of longtitude in Phnom Penh

    const data = await getUV(lat, lng);
    res.render("pages/dashboard", {
      uv: data.uv,
      lat,
      lng
    });
  } catch (error) {
    console.log("Dashboard error: ", error.message);
    res.status(500).send(error.message);
  }
  
});

//uv page
router.get("/uv", (req, res) => {
 res.render("pages/uv");
});

//guide page
router.get("/guide", (req, res) => {
  res.render("pages/guide");
});

//about page
router.get("/about", (req, res) => {
  res.render("pages/about");
});

export default router;