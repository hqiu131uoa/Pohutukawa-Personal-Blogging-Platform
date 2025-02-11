import express from "express";

const router = express.Router();

// import child routes
// import tempRoutes from "./api-temp.js";
// router.use("/messages", tempRoutes);

import userRoutes from "./user.js";
import articleRoutes from "./article.js";
import commentRoutes from "./comment.js";
import likesRoutes from "./like.js";

router.use("/users",userRoutes);
router.use("/articles",articleRoutes);
router.use("/comments",commentRoutes);
router.use("/likes",likesRoutes);


export default router;
