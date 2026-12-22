const cron = require("node-cron");
const sendEmail = require("./sendEmail");
const ConnectionRequestModel = require("../models/connectionRequest");
const { format, subDays, startOfDay, endOfDay } = require("date-fns");
const { TZDate } = require("@date-fns/tz");

cron.schedule(
      "0 8 * * *",
    async () => {
        try {
            const now = TZDate.tz("Asia/Kolkata");
            const yesterday = subDays(now, 1);
            const yesterdayStart = startOfDay(yesterday);
            const yesterdayEnd = endOfDay(yesterday);

            const pendingRequests = await ConnectionRequestModel.find({
                status: "interested",
                createdAt: {
                    $gte: yesterdayStart,
                    $lt: yesterdayEnd
                }
            }).populate("fromUserId toUserId");

            const listOfEmails = [...new Set(pendingRequests.map(req => req.toUserId.emailId))];

            let sent = 0;
            let failed = 0;

            for (const email of listOfEmails) {
                try {
                    await sendEmail({
                        to: process.env.SES_TEST_EMAIL, // Use email for real recipients
                        subject: "DevTinder - Daily Reminder",
                        text: "Check your pending connection requests.",
                    });
                    sent++;
                } catch (error) {
                    failed++;
                    console.error("Reminder email failed:", error.message);
                }
            }

            console.log(`Reminder emails: ${sent} accepted, ${failed} failed`);
        } catch (error) {
            console.error("Cron job failed:", error);
        }
    },
    {
        timezone: "Asia/Kolkata",
    }

    // Cron job test, log after every 10 seconds
    // "*/10 * * * * *",
    // ()=>{
    //     console.log("Hello World, "+ new Date());
    // }
);