import { check } from "express-validator";

const validateRequiredUsername = [
	check('username').isLength({ min: process.env.USERNAME_MIN_LENGTH })
	.withMessage(`Username must be at least ${process.env.USERNAME_MIN_LENGTH} characters long`)
	.trim(),
];

const validateOptionalUsername = [
	check('username').optional().isLength({ min: process.env.USERNAME_MIN_LENGTH })
	.withMessage(`Username must be at least ${process.env.USERNAME_MIN_LENGTH} characters long`)
	.trim(),
];

export const validateRequiredPassword = [
	check('password').isLength({ min: process.env.PASSWORD_MIN_LENGTH })
	.withMessage(`Password must be at least ${process.env.PASSWORD_MIN_LENGTH} characters long`)
	.matches(/\d/).withMessage('Password must contain a number')
	.matches(/[A-Z]/).withMessage('Password must contain an uppercase letter')
	.trim().escape(),
]

const validateOptionalPassword = [
	check('password').optional().isLength({ min: process.env.PASSWORD_MIN_LENGTH })
	.withMessage(`Password must be at least ${process.env.PASSWORD_MIN_LENGTH} characters long`)
	.matches(/\d/).withMessage('Password must contain a number')
	.matches(/[A-Z]/).withMessage('Password must contain an uppercase letter')
	.trim().escape(),
]

export const validateRequiredEmail = [
	check('email').isEmail().normalizeEmail().trim()
	.withMessage('Invalid email format'),
];

const validateOptionalEmail = [
	check('email').optional().isEmail().normalizeEmail().trim()
	.withMessage('Invalid email format'),
];

const validateUserData = [
	check('firstName').optional().isString().trim().escape(),
	check('lastName').optional().isString().trim().escape(),
	check('birthdate').optional().isISO8601().toDate(),
]

export const validateMongoId = [
	check('id').isMongoId().withMessage('Invalid ID format'),
];

export const validateUserRegistration = validateRequiredUsername
.concat(validateRequiredEmail, validateRequiredPassword, validateUserData);

export const validateUserLogin = validateRequiredUsername
.concat(validateRequiredPassword);

export const validateUserUpdate = validateUserData
.concat(validateOptionalUsername, validateOptionalPassword, validateOptionalEmail);