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
// **Route to register a new user**
router.post('/register',upload.single('avatar'), userController.register);
// **Route to get all users**
router.get('/', requiresAuthentication, userController.getAllUsersController);
// **Route to login**
router.post('/login', userController.login);
// **Route to logout**
router.post('/logout', userController.logout);
// **Route to get user info**
router.get('/:id', userController.getUserInfo);
// **Route to update user info**
router.patch('/:id', requiresAuthentication, userController.updateUser);
// **Route to delete user account**
router.delete('/:id', requiresAuthentication, userController.deleteUserAccountController);
// **Route to login as an admin**
router.post('/admin/login', userController.adminLogin);




export default router;

