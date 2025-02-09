import express from "express";
import * as articleController from './controllers/articleController.js';
import { requiresAuthentication } from "../../middleware/auth-middleware.js";


const router = express.Router();

router.get('/', articleController.getArticle);
router.get('/:id', articleController.getArticleByID);
router.post('/', requiresAuthentication, articleController.createNewArticle);
router.patch('/:id', requiresAuthentication, articleController.updateArticle);
router.delete('/:id', requiresAuthentication, articleController.deleteArticle);




export default router;
