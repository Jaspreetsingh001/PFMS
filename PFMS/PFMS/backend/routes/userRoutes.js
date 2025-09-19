import express from 'express';
import userController from '../controllers/UserController.js';
import isLoggedIn from '../utils/isLoggedIn.js';

const router = express.Router();

router.post('/register', userController.registerUser);

router.post('/login', userController.loginUser);

router.get('/logout', userController.logoutUser);

router.post('/update-currency', isLoggedIn ,userController.updateCurrency);

router.post('/change-password', isLoggedIn ,userController.changePassword);


export default router;
