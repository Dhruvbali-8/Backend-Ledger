const nodemailer = require("nodemailer");

/* ==============================
   TRANSPORTER (GMAIL OAuth2)
================================*/
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

/* ==============================
   VERIFY CONNECTION
================================*/
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Error connecting to email server:", error);
  } else {
    console.log("✅ Email server ready to send messages");
  }
});

/* ==============================
   GENERIC EMAIL SENDER
================================*/
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Backend Ledger" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });

    console.log("📨 Message sent:", info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Error sending email:", error);
    throw error;
  }
};

/* ==============================
   REGISTRATION SUCCESS MAIL
================================*/
const sendRegistrationMail = async (userEmail, name) => {
  const subject = "🎉 Registration Successful - Welcome!";

  const text = `Hello ${name},

Your registration was successful!

Welcome aboard 🚀.
Your account has been created successfully.

If this wasn't you, please contact support.

Best regards,
Your App Team`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height:1.6; padding:20px;">
      <h2 style="color:#4CAF50;">🎉 Welcome ${name}!</h2>

      <p>Meethe chakke!!, ghu khale mera upr baith kr hugta rhio bss</b>.</p>

      <p>You can now login and start using our platform.</p>

      <a href="http://localhost:3000/login"
         style="
           display:inline-block;
           padding:10px 18px;
           background:#4CAF50;
           color:white;
           text-decoration:none;
           border-radius:5px;
           margin-top:10px;
         ">
         Login Now
      </a>

      <hr style="margin-top:20px"/>

      <p style="font-size:13px;color:gray;">
        If you did not create this account, please contact support immediately.
      </p>

      <p>— Backend Ledger Team</p>
    </div>
  `;

  // reuse generic sender
   await sendEmail(userEmail, subject, text, html);
};

module.exports = {
  transporter,
  sendEmail,
  sendRegistrationMail,
};