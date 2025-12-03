import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const userRoleSchema = new Schema({
	roleName: { type: String, required: true, unique: true },
	description: { type: String, required: false },
},
{
	autoCreate: true,
});

const UserRole = mongoose.model('UserRole', userRoleSchema);

export { UserRole };