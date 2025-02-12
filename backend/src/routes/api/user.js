import express from "express";
import * as userController from './controllers/userController.js';
import { requiresAuthentication } from "../../middleware/auth-middleware.js";
import upload from '../../middleware/multer-middleware.js';


const router = express.Router();
// you can't put the /me /check-userrouter under the /:id , otherwise,there will be some issues(empty body).
router.get(`/check-username`,userController.checkName);
router.get('/me',requiresAuthentication,(req,res) =>{
    if (req.user) {
        return res.json({ isLoggedIn: true, user: req.user });
      } else {
        return res.json({ isLoggedIn: false });
      }});

router.post('/register',upload.single('avatar'), userController.register);
router.get('/', requiresAuthentication, userController.getAllUsersController);
router.post('/login', userController.login);
router.post('/logout', userController.logout);
router.get('/:id', userController.getUserInfo);
router.patch('/:id', requiresAuthentication,upload.single('avatar'), userController.updateUser);
// router.delete('/:id', requiresAuthentication, userController.deleteUser);
router.delete('/:id', requiresAuthentication, userController.deleteUserAccountController);

router.post('/admin/login', userController.adminLogin);




export default router;

