import express from 'express';
import accountController from '../controllers/accountController.js';
import isLoggedIn from '../utils/isLoggedIn.js';
const router = express.Router();

router.post('/add-account', isLoggedIn, accountController.createAccount);
router.get('/accounts', isLoggedIn, accountController.getAccounts);
router.post('/delete/:id', isLoggedIn, accountController.deleteAccount);

export default router;
