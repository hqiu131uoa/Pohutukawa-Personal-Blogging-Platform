import express from "express";
import * as userController from './controllers/userController.js';


const router = express.Router();


router.post('/register', userController.register);
router.post('/login', userController.login);
router.post('/logout', userController.logout);
router.get('/:id', userController.getUserInfo);
router.patch('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;

