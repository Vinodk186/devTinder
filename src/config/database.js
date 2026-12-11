const dns = require('node:dns');

// Work around SRV lookup failures in Node.js v24.13.0 on Windows.
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect(
        "mongodb+srv://vinodaecec_db_user:EMkoT8Cy6UBujE42@namastenode.ex5cgm3.mongodb.net/devTinder"
    );
};

module.exports = connectDB;
