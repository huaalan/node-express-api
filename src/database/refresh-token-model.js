import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import { hashToken } from '../util/auth.js';

const Schema = mongoose.Schema;

const refreshTokenSchema = new Schema({
	userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
	token: { type: String, required: true, unique: true },
	deviceId: { type: String, required: true },
	revokedAt: { type: Date, default: null },
	expiresAt: { type: Date, required: true }
},
{
	autoCreate: true,
	timestamps: true
});

refreshTokenSchema.pre('save', async function(next) {
	try {
		if (!this.isModified('token')) {
			return next();
		}
		this.token = await hashToken(this.token);
		next();
	} catch (error) {
		next(error);
	}
});

refreshTokenSchema.virtual('isValid').get(function() {
	return !this.revokedAt && this.expiresAt > new Date();
});

const RefreshToken = mongoose.model('RefreshToken', refreshTokenSchema);

export { RefreshToken };
