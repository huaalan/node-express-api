import dotenv from "dotenv";
dotenv.config();
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const Schema = mongoose.Schema;

const userSchema = new Schema({
	firstName: { type: String, required: false },
	lastName: { type: String, required: false },
	birthdate: { type: Date, required: false },
	gender: { type: String, required: false, enum: ['male', 'female', 'other'] },
	email: { type: String, required: true, unique: true },
	username: { type: String, required: true, minlength: process.env.USER_MIN_LENGTH, unique: true },
	password: { type: String, required: true, minlength: process.env.PASSWORD_MIN_LENGTH, select: false },
	role: { type: String, ref: 'UserRole', required: true, default: 'user' }
},
{
	autoCreate: true,
	timestamps: true
});

userSchema.pre('save', async function(next) {
	try {
		if (!this.isModified('password')) {
			return next();
		}
		const salt = await bcrypt.genSalt(10);
		this.password = await bcrypt.hash(this.password, salt);
		next();
	} catch (error) {
		next(error);
	}
});

userSchema.methods.comparePassword = async function(candidatePassword) {
	try {
		return await bcrypt.compare(candidatePassword, this.password);
	} catch (error) {
		throw new Error('Password comparison failed');
	}
};

const User = mongoose.model('User', userSchema);

export { User };
