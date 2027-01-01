import express from "express";
import path from "path";
import router from "./router"
import routerAdmin from "./routerr-admin"
import morgan from "morgan"
import { MORGAN_FORMAT } from "./libs/config"

/** 1-ENTERANCE */ // kirish / public,  module packagelar
const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true })); //formdan kelgan requestlarni olish
app.use(express.json());
app.use(morgan(MORGAN_FORMAT));

/** 2-SESSIONS*/ // API larni chaqirish

/** 3-VIEWS*/ // EJS filelarni chaqirish frontendga chiqadigan filelar
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

/** 4-ROUTERS*/
// SSR: EJS
app.use("/admin", routerAdmin);     //SSR     // SPA: REACT API service 
app.use("/", router);               //SPA      //Middleware Design Pattern 

export default app; // module.exports