import User from '../models/User.js';
import wrapAsyncErrors  from '../error/wrapAsyncErrors.js';
import AppError from '../error/AppError.js';


const userController = {};

userController.registerUser = wrapAsyncErrors(async (req, res , next) => {
	const { fullName, email, password, confirmPassword } = req.body;

	if (!fullName || !email || !password || !confirmPassword) {
		return next(new AppError('All fields are required', 400));
	}
	if (password !== confirmPassword) {
		return next(new AppError('Passwords do not match', 400));
	}

	const user = await User.create({ fullName, email, password });
	req.session.userId = user.id;

	await new Promise(resolve => setTimeout(resolve, 1000));

	return res.redirect('/dashboard');
});


userController.loginUser = wrapAsyncErrors(async (req, res , next) => {
	const { email, password } = req.body;
	
	if (!email || !password) {
		return next(new AppError('All fields are required', 400));
	}
	
	const user = await User.findOne({ where : { email } });
	if (!user) {
		return next(new AppError('User not found', 404));
	}
	
	req.session.userId = user.id;

	await new Promise(resolve => setTimeout(resolve, 1000));
	return res.redirect('/dashboard');
});	


userController.logoutUser = wrapAsyncErrors(async (req, res , next) => {
	req.session.destroy();

	await new Promise(resolve => setTimeout(resolve, 1000));
	return res.redirect('/login');
});


userController.getUser = wrapAsyncErrors(async (req, res , next) => {
	const user = await User.findByPk(req.session.userId);
	res.status(200).json({ message : 'User fetched successfully', user });
});

userController.updateCurrency = wrapAsyncErrors(async (req, res , next) => {
	const { currency } = req.body;
	const user = await User.findByPk(req.session.userId);
	user.currency = currency;
	await user.save();
	return res.redirect('/settings');
});


userController.changePassword = wrapAsyncErrors(async (req, res , next) => {
	const { newPassword } = req.body;
	const user = await User.findByPk(req.session.userId);
	user.password = newPassword;
	await user.save();
	return res.redirect('/settings');
});

export default userController;
