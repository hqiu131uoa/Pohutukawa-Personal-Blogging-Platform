import express from "express";
import { requiresAuthentication } from "../../middleware/auth-middleware.js";
import * as likesController from './controllers/likeController.js';

const router = express.Router();

// **Like and unlike an article**
router.post('/article/like', requiresAuthentication, likesController.likeArticle);
router.post('/article/unlike', requiresAuthentication, likesController.unlikeArticle);

// **Like and unlike a comment**
router.post('/comment/like', requiresAuthentication, likesController.likeComment);
router.post('/comment/unlike', requiresAuthentication, likesController.unlikeComment);

// **Get the number of likes (for articles and comments)**
router.get('/article/:article_id/count', likesController.getArticleLikesCount);
router.get('/comment/:comment_id/count', likesController.getCommentLikesCount);

// **Check like status (for articles and comments)**
router.get('/article/:article_id/status', requiresAuthentication, likesController.getArticleLikeStatus);
router.get('/comment/:comment_id/status', requiresAuthentication, likesController.getCommentLikeStatus);

export default router;
