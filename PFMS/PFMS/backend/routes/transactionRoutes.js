import express from 'express';
import isLoggedIn from '../utils/isLoggedIn.js';
import transactionController from '../controllers/transactionController.js';
const router = express.Router();

router.post('/add-transaction' , isLoggedIn , transactionController.addTransaction);
router.get('/transactions' , isLoggedIn , transactionController.getTransactions);
router.post('/delete/:id' , isLoggedIn , transactionController.deleteTransaction);
router.post('/edit/:id' , isLoggedIn , transactionController.editTransaction);
	
export default router;
