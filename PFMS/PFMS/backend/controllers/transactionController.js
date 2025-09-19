import wrapAsyncErrors from '../error/wrapAsyncErrors.js';
import Transaction from '../models/Transaction.js';
import User from '../models/User.js';
const transactionController = {};

transactionController.getTransactions = wrapAsyncErrors(async  (req, res , next) => {
	const userId = req.session.userId;
	const foundUser = await User.findByPk(userId);

	const where = { userId };

	const { type , category , date } = req.query;

	if(type){
		where.type = type;
	}
	if(category){
		where.category = category;
	}
	if(date){
		where.date = date;
	}	

	const transactions = await Transaction.findAll({
		where ,
		raw : true,

	})

	res.render('transaction.ejs' , {user : foundUser , transactions , userCurrency : foundUser.currency });
})

transactionController.addTransaction = wrapAsyncErrors(async  (req, res , next) => {
	const { amount , description , type , date , category } = req.body;
	const userId = req.session.userId;

	const transaction = await Transaction.create({
		amount , description , type , date , category , userId
	})

	res.redirect('/transactions');
})

transactionController.deleteTransaction = wrapAsyncErrors(async  (req, res , next) => {
	const { id } = req.params;
	await Transaction.destroy({
		where : { id }
	})
	res.redirect('/transactions');
})

transactionController.editTransaction = wrapAsyncErrors(async  (req, res , next) => {
	const { id } = req.params;
	const { amount , description , type , date } = req.body;
	await Transaction.update({
		amount , description , type , date 
	})
})

export default transactionController;
