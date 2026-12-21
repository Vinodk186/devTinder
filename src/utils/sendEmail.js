const { SendEmailCommand } = require("@aws-sdk/client-sesv2");
const sesClient = require("./sesClient");

const sendEmail = async ({ to, subject, text, html }) => {
  const command = new SendEmailCommand({
    FromEmailAddress: process.env.SES_FROM_EMAIL,

    FeedbackForwardingEmailAddress:
      process.env.SES_FEEDBACK_EMAIL,

    Destination: {
      ToAddresses: [to],
    },

    Content: {
      Simple: {
        Subject: {
          Data: subject,
          Charset: "UTF-8",
        },

        Body: {
          Text: {
            Data: text,
            Charset: "UTF-8",
          },

          ...(html && {
            Html: {
              Data: html,
              Charset: "UTF-8",
            },
          }),
        },
      },
    },
  });

  const response = await sesClient.send(command);

  return response;
};

module.exports = sendEmail;