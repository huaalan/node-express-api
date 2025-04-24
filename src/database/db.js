import dotenv from "dotenv";
dotenv.config();
import mongoose from 'mongoose';

let db = null;

const url = process.env.MONGODB_URL;

async function connectDatabase() {

    await mongoose.connect(url);
    db = mongoose.connection;

    db.on('error', console.error.bind(console, 'connection error:'));
    db.once('open', function() {
      console.log('Database connected successfully');
    });
}

async function getDatabase() {
    if (!db) await connectDatabase();
    return db;
  }

export { connectDatabase, getDatabase };