import express from "express";
import path from "path";
import router from "./router";
import routerAdmin from "./router-admin";
import morgan from "morgan";
import { MORGAN_FORMAT } from "./libs/config";

//// 1 - ENTRANCE ////
const app = express();
// console.log("__dirname:", __dirname);
app.use(express.static(path.join(__dirname, "public")));  // Middleware DP - publicni ochiqlayabdi
app.use(express.urlencoded({ extended: true }));   // Middleware DP - Tr API support
app.use(express.json());                           // Middleware DP - REST API support
app.use(morgan(MORGAN_FORMAT));                    // Middleware DP - Logging jarayonini tashkillaydi

//// 2 - SESSIONS ////

//// 3 - VIEWS ////
// Backendta HTML(Frontendni) ni qurib beradi.
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


//// 4 - ROUTERS ////
// Biz Burak loyihasini 2 maqsadta ishlayabmiz:
// 1. BSSR: EJS orqali backendta frontendni toliq qurib olish
app.use("/admin", routerAdmin);   // BSSR: EJS
// 2. SPA loyihamizga REACT orqali userlar uchun xizmat qiladigan server (REST API server orqali)
app.use("/", router);             // SPA: REACT



export default app;