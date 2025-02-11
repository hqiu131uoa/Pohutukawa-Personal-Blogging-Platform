import express from "express";
import * as articleController from './controllers/articleController.js';
import { requiresAuthentication } from "../../middleware/auth-middleware.js";
import upload from '../../middleware/multer-middleware.js';



const router = express.Router();

router.get('/query', articleController.getArticleByQuery);
router.get('/', articleController.getArticle);
router.get('/:id', articleController.getArticleByID);
router.post('/', requiresAuthentication, upload.single('cover'), articleController.createNewArticle);
router.patch('/:id', requiresAuthentication, upload.single('cover'), articleController.updateArticle);
router.delete('/:id', requiresAuthentication, articleController.deleteArticle);




export default router;
