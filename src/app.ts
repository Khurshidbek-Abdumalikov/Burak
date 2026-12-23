import express from "express";
import path from "path";

/** 1-ENTERANCE */ // kirish / public,  module packagelar
const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/** 2-SESSIONS*/ // API larni chaqirish

/** 3-VIEWS*/ // EJS filelarni chaqirish frontendga chiqadigan filelar
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

/** 4-ROUTERS*/

export default app; // module.exports