import express from "express";
import * as commentController from './controllers/commentController.js';
import { requiresAuthentication } from "../../middleware/auth-middleware.js";

const router = express.Router();

// **Route to get all comments within an article**
router.get("/", commentController.getAllCommentsWithinArticle);

// **Route to add a new comment (requires authentication)**
router.post("/", requiresAuthentication, commentController.addNewComment);

// **Route to delete a comment by its ID (requires authentication)**
router.delete('/:id', requiresAuthentication, commentController.deleteComment);

export default router;
