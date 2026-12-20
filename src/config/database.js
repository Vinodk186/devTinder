const dns = require('node:dns');

// Work around SRV lookup failures in Node.js v24.13.0 on Windows.
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect(
        process.env.DB_CONNECTION_SECRET
    );
};

module.exports = connectDB;
