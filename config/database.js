const mongoose = require('mongoose');

const connectCredential = `mongodb://${process.env.MONGODB_USER}:${process.env.MONGODB_PASS}@${process.env.MONGODB_HOST}:${process.env.MONGODB_PORT}/${process.env.MONGODB_NAME}?authSource=admin`;

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(connectCredential);
        console.log('database connect -> ok');
        console.log(connectCredential);
    }
    catch (err) {
        console.log(err);
        process.exit(1);
    }
}

mongoose.connection.on('connected', () => {
  console.log('🐭 Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.log('🐭 Mongoose connected error: ', err.message);
});

mongoose.connection.on('disconnected', (err) => {
  console.log('🐭 Mongoose disconnected from Mongo');
});

// shutdown

process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('************** \n','MongoDB connection closed');
  process.exit(0);
});

module.exports = connectDB;
