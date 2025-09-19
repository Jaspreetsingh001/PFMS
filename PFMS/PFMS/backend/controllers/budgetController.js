import Budget from '../models/Budget.js';
import User from '../models/User.js';
import wrapAsyncErrors from '../error/wrapAsyncErrors.js';
import AppError from '../error/AppError.js';
import Transaction from '../models/Transaction.js';

const budgetController = {};

budgetController.getBudget = wrapAsyncErrors(async (req, res, next) => {
	const userId = req.session.userId;
	const foundUser = await User.findByPk(userId);

	if(!foundUser){
		return next(new AppError(404, 'User not found'));
	}

	const transactions = await Transaction.findAll({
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

	return res.render('budgets.ejs', {user : foundUser, info, budget : budget || {
		monthlyBudget : 0,
		estimatedTaxes : 0,
		loanInstallments : 0,
	}});
});


budgetController.createBudget = wrapAsyncErrors(async (req, res, next) => {
	const userId = req.session.userId;
	const foundUser = await User.findByPk(userId);

	if(!foundUser){
		return next(new AppError(404, 'User not found'));
	}

	const findBudget = await Budget.findOne({
		where : {
			userId
		},
		raw : true,
	});
	
	if(findBudget){
		await findBudget.destroy();
	}

	const {monthlyBudget, estimatedTaxes, loanInstallments} = req.body;

	const newBudget = await Budget.create({monthlyBudget, estimatedTaxes, loanInstallments, userId});

	return res.redirect('/budgets');
});

export default budgetController;
