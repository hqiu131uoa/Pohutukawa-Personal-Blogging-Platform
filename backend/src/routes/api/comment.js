import express from "express";
import * as commentController from './controllers/commentController.js';
import { requiresAuthentication } from "../../middleware/auth-middleware.js";


const router = express.Router();

router.get("/",commentController.getAllCommentsWithinArticle);

export default router;