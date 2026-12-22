const cron = require("node-cron");

cron.schedule(
    //Cron job test, log after every 10 seconds
    "*/10 * * * * *",
    () => {
        console.log("Hello World, " + new Date());
    }
);