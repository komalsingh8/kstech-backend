import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const sendEmail = async ({ to, subject, html }) => {
  try {
    const msg = {
      to,
      from: process.env.EMAIL_FROM, // MUST be verified sender
      subject,
      html,
    };

    await sgMail.send(msg);
    console.log("✅ Email sent to:", to);
  } catch (error) {
    console.error(
      "❌ Email error:",
      error.response?.body || error.message
    );
  }
};
