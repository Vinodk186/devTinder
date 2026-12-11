const { existsSync } = require("node:fs");
const { resolve } = require("node:path");

const envPath = resolve(__dirname, "../../.env");
if (existsSync(envPath)) {
    process.loadEnvFile(envPath);
}

const dns = require('node:dns');

// Work around SRV lookup failures in Node.js v24.13.0 on Windows.
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');

const connectDB = async () => {
   if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is required. Set it in .env or the environment.");
    }

    await mongoose.connect(process.env.MONGODB_URI);
};

module.exports = connectDB;
