require("dotenv").config();

const sendEmail = require("./sendEmail");

const testEmail = async () => {
  try {
    const response = await sendEmail({
      to: process.env.SES_TEST_EMAIL,
      subject: "DevTinder - Amazon SES Test",

      text: "Congratulations! Amazon SES integration is working.",

      html: `
        <h1>Welcome to DevTinder!</h1>
        <p>Congratulations, Vinod!</p>
        <p>Amazon SES integration is working successfully.</p>
        <p>Regards,</p>
        <p>Team DevTinder</p>
      `,
    });

    console.log("Email accepted successfully!");
    console.log("Message ID:", response.MessageId);
  } catch (error) {
    console.error("Failed to send email:", error);
    process.exitCode = 1;
  }
};

testEmail();