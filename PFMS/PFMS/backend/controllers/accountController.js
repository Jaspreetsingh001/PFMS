	import Account from '../models/Accounts.js';
	import User from '../models/User.js';
	import wrapAsyncErrors  from '../error/wrapAsyncErrors.js';
	import AppError from '../error/AppError.js';

	const accountController = {};

	accountController.createAccount = wrapAsyncErrors(async (req, res, next) => {
		const userId = req.session.userId;
		const foundUser = await User.findByPk(userId);
		
		if(!foundUser){
			return next(new AppError(404, 'User not found'));
		}

		const { accountName, bank, accountNumber, otherDetails } = req.body;

		const newAccount = await Account.create({
			accountName, bank, accountNumber, otherDetails, userId
		});
		
		return res.redirect('/accounts');
	});

	accountController.getAccounts = wrapAsyncErrors(async (req, res, next) => {
		const userId = req.session.userId;
		const foundUser = await User.findByPk(userId);

		if(!foundUser){
			return next(new AppError(404, 'User not found'));
		}
		
		const accounts = await Account.findAll({
			where : {
				userId
			},
			raw : true,
		});
		return res.render('accounts.ejs', {user : foundUser, accounts : accounts || []});
	});

	accountController.deleteAccount = wrapAsyncErrors(async (req, res, next) => {
		const { id } = req.params;
		const userId = req.session.userId;
		const foundUser = await User.findByPk(userId);

		if(!foundUser){
			return next(new AppError(404, 'User not found'));
		}

		const account = await Account.findByPk(id);

		if(!account){
			return next(new AppError(404, 'Account not found'));
		}

		await account.destroy();

		return res.redirect('/accounts');
	});


	export default accountController;


