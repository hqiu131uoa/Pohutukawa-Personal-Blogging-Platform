import express from "express";
import * as userController from './controllers/userController.js';
import { requiresAuthentication } from "../../middleware/auth-middleware.js";
import upload from '../../middleware/multer-middleware.js';


const router = express.Router();
// you can't put the /me router under the /:id ,otherwise,there will be some issues.
router.get('/me',requiresAuthentication,(req,res) =>{
    if (req.user) {
        return res.json({ isLoggedIn: true, user: req.user });
      } else {
        return res.json({ isLoggedIn: false });
      }});

router.post('/register',upload.single('avatar'), userController.register);
router.post('/login', userController.login);
router.post('/logout', userController.logout);
router.get('/:id', userController.getUserInfo);
router.patch('/:id', requiresAuthentication, userController.updateUser);
// router.delete('/:id', requiresAuthentication, userController.deleteUser);
router.get(`/check-username`,userController.checkName);
router.delete('/:id', requiresAuthentication, userController.deleteUserAccountController);




export default router;

