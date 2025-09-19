import express from 'express'
const app = express();

//Packages
import sequelize from './config/SQLconnection.js'
import session from 'express-session'
import bodyParser from 'body-parser';
import errorMiddleware from './error/errorMiddleware.js'
import cors from 'cors'
import path from 'path';

import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
	secret: 'secret12',
	resave: true,
	saveUninitialized: true
}))

app.use(cors({
	origin: ["http://127.0.0.1:5500"], 
	methods: ['GET', 'POST', 'PUT', 'DELETE'],
	credentials: true, 
  }));

  app.set('views', path.join(__dirname, 'views'));

//Routes
import appRoutes from './routes/appRoutes.js';
import userRoutes from './routes/userRoutes.js';
import accountRoutes from './routes/accountRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';

app.use('/', appRoutes);
app.use('/api/user' , userRoutes);
app.use('/api/accounts' , accountRoutes);
app.use('/api/budgets' , budgetRoutes);
app.use('/api/transactions' , transactionRoutes);

//Error Middleware
app.use(errorMiddleware);

const startServer = async () => {
	await sequelize.authenticate()
		.then(() => {
			console.log('SQL Connected Successfully.');
		})
		.catch(err => {
			console.error('Unable to connect to the database:', err);
		});

	app.listen(3000, () => {
		console.log('Server is running on port 3000')
	})
};

startServer();