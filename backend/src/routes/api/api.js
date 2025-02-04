import express from "express";

const router = express.Router();

// import child routes
// import tempRoutes from "./api-temp.js";
// router.use("/messages", tempRoutes);

import userRoutes from "./user.js";
import articleRoutes from "./article.js"

router.use("/users",userRoutes);
router.use("/articles",articleRoutes)


export default router;
