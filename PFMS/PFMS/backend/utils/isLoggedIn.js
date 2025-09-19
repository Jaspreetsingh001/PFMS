import AppError from '../error/AppError.js';

export default function isLoggedIn(req, res, next) {
	if (!req.session.userId) {
		return res.redirect('/home');
	}
	next();
}

