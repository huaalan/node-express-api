import mongoose from "mongoose";

const Schema = mongoose.Schema;

const blacklistSchema = new Schema({
	token: { type: String, ref: 'User', required: true }
},
{
	timestamps: true
});

const Blacklist = mongoose.model('Blacklist', blacklistSchema);

export { Blacklist };