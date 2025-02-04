import express from "express";
import * as articleController from './controllers/articleController.js';
const router = express.Router();

router.get('/', articleController.getArticle);
router.get('/:id', articleController.getArticleByID);


export default router;
