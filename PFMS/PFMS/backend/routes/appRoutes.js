import express from 'express';
import isLoggedIn from '../utils/isLoggedIn.js';
import User from '../models/User.js';
import transactionController from '../controllers/transactionController.js';
import accountController from '../controllers/accountController.js';
import budgetController from '../controllers/budgetController.js';
import Transaction from '../models/Transaction.js';
import Budget from '../models/Budget.js';
import Account from '../models/Accounts.js';

const router = express.Router();

router.get('/' , isLoggedIn , (req, res , next) => {
	res.redirect('/dashboard');
})

router.get('/home' , (req, res , next) => {
	res.render('welcome.ejs');
})

router.get('/login' , (req, res , next) => {
	res.render('login.ejs');
})

router.get('/register' , async (req, res , next) => {
	res.render('register.ejs');
})

router.get('/dashboard' , isLoggedIn , async (req, res , next) => {
	const userId = req.session.userId;
	const foundUser = await User.findByPk(userId);
	const transactions = await Transaction.findAll({
		where : {
			userId
		},
		raw : true,
	});

	const accounts = await Account.findAll({
		where : {
			userId
		},
		raw : true,
	});

	const info = {totalIncome : 0, totalSpending : 0, totalSavings : 0};
	
	transactions.forEach(transaction => {
		if(transaction.type === 'income'){
			info.totalIncome += transaction.amount;
		}else{
			info.totalSpending += transaction.amount;
		}
	});

	info.totalSavings = info.totalIncome - info.totalSpending;

	const budget = await Budget.findOne({
		where : {
			userId
		},
		raw : true,
	});

	let budgetString = 'Not set'
	if(budget){
		budgetString = budget.monthlyBudget;
	}

	const totalIncome = await Transaction.findAll({
		where : {
			userId : userId,
		},
		raw : true
	});
	
	
	res.render('dashboard.ejs' ,  { user : foundUser , info , budgetString , accounts ,transactions , userCurrency : foundUser.currency });
})

router.get('/accounts' , isLoggedIn , accountController.getAccounts);

router.get('/settings' , isLoggedIn , async (req, res , next) => {
	const userId = req.session.userId;
	const foundUser = await User.findByPk(userId);
	res.render('settings.ejs' , { user : foundUser });
})

router.get('/budgets' , isLoggedIn , budgetController.getBudget);


router.get('/transactions' , isLoggedIn , transactionController.getTransactions);

export default router;
