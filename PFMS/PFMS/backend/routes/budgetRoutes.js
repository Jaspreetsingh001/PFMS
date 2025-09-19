import express from 'express';
import budgetController from '../controllers/budgetController.js';
import isLoggedIn from '../utils/isLoggedIn.js';

const router = express.Router();

router.get('/budget' , isLoggedIn , budgetController.getBudget);
router.post('/set-budget' , isLoggedIn , budgetController.createBudget);

export default router;
