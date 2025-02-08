import express from "express";

const router = express.Router();

// import child routes
// import tempRoutes from "./api-temp.js";
// router.use("/messages", tempRoutes);

import userRoutes from "./user.js";
import articleRoutes from "./article.js";
import commentRoutes from "./comment.js";

router.use("/users",userRoutes);
router.use("/articles",articleRoutes);
router.use("/comments",commentRoutes);


export default router;
