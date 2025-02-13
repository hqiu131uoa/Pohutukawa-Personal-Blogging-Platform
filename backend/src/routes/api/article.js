import express from "express";
import * as articleController from './controllers/articleController.js';
import { requiresAuthentication } from "../../middleware/auth-middleware.js";
import upload from '../../middleware/multer-middleware.js';

const router = express.Router();

// **Route to get articles based on query parameters**
router.get('/query', articleController.getArticleByQuery);

// **Route to get all articles**
router.get('/', articleController.getArticle);

router.get('/subscribed-articles', requiresAuthentication, articleController.getSubscribedArticlesController);


// **Route to get an article by its ID**
router.get('/:id', articleController.getArticleByID);

// **Route to create a new article (requires authentication and file upload)**
router.post('/', requiresAuthentication, upload.single('cover'), articleController.createNewArticle);

// **Route to update an article by its ID (requires authentication and file upload)**
router.patch('/:id', requiresAuthentication, upload.single('cover'), articleController.updateArticle);

// **Route to delete an article by its ID (requires authentication)**
router.delete('/:id', requiresAuthentication, articleController.deleteArticle);


export default router;
