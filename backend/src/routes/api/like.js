import express from "express";
import { requiresAuthentication } from "../../middleware/auth-middleware.js";
import * as likesController from './controllers/likeController.js';


const router = express.Router();


// 文章点赞与取消点赞
router.post('/article/like', requiresAuthentication, likesController.likeArticle);
router.post('/article/unlike', requiresAuthentication, likesController.unlikeArticle);

// 评论点赞与取消点赞
router.post('/comment/like', requiresAuthentication, likesController.likeComment);
router.post('/comment/unlike', requiresAuthentication, likesController.unlikeComment);

// 获取点赞数量（文章和评论）
router.get('/article/:article_id/count', likesController.getArticleLikesCount);
router.get('/comment/:comment_id/count', likesController.getCommentLikesCount);

router.get('/article/:article_id/status', requiresAuthentication, likesController.getArticleLikeStatus);
router.get('/comment/:comment_id/status', requiresAuthentication, likesController.getCommentLikeStatus);


export default router;