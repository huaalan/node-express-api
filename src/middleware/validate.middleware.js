import { check } from "express-validator";

const validateUserRegistration = [
	check('email').isEmail().normalizeEmail().trim(),
	check('username').isLength({ min: process.env.USER_MIN_LENGTH })
	.withMessage(`Username must be at least ${process.env.USER_MIN_LENGTH} characters long`)
	.trim(),
	check('password').isLength({ min: process.env.PASSWORD_MIN_LENGTH })
	.withMessage(`Password must be at least ${process.env.PASSWORD_MIN_LENGTH} characters long`)
	.matches(/\d/).withMessage('Password must contain a number')
	.matches(/[A-Z]/).withMessage('Password must contain an uppercase letter')
	.trim().escape(),
	check('firstName').optional().isString().trim().escape(),
	check('lastName').optional().isString().trim().escape(),
	check('birthdate').optional().isISO8601().toDate(),
];

const validateUserLogin = [
	check('username').isLength({ min: process.env.USER_MIN_LENGTH })
	.withMessage(`Username must be at least ${process.env.USER_MIN_LENGTH} characters long`)
	.trim(),
	check('password').isLength({ min: process.env.PASSWORD_MIN_LENGTH })
	.withMessage(`Password must be at least ${process.env.PASSWORD_MIN_LENGTH} characters long`)
	.matches(/\d/).withMessage('Password must contain a number')
	.matches(/[A-Z]/).withMessage('Password must contain an uppercase letter')
	.trim().escape(),
];

const validateUsername = [
	check('username').isLength({ min: process.env.USER_MIN_LENGTH })
	.withMessage(`Username must be at least ${process.env.USER_MIN_LENGTH} characters long`)
	.trim(),
];

const validatePassword = [
	check('password').isLength({ min: process.env.PASSWORD_MIN_LENGTH })
	.withMessage(`Password must be at least ${process.env.PASSWORD_MIN_LENGTH} characters long`)
	.matches(/\d/).withMessage('Password must contain a number')
	.matches(/[A-Z]/).withMessage('Password must contain an uppercase letter')
	.trim().escape(),
]

const validateMongoId = [
	check('id').isMongoId().withMessage('Invalid ID format'),
];

export { 
	validateUserRegistration, 
	validateUserLogin,
	validateUsername,
	validatePassword,
	validateMongoId,
};