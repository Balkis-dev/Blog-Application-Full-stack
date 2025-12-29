const nodemailer = require("nodemailer");

module.exports = async(userEmail,subject,htmlTemplate) => {
    try {
        const transporter = nodemailer.createTransport({
            service:"gmail",
            auth: {
                user:process.env.APP_EMAIL_ADDRESS, //sender
                pass:process.env.APP_EMAIL_PASSWORD,
            }
        });
      console.log(process.env.APP_EMAIL_ADDRESS);
      console.log(process.env.APP_EMAIL_PASSWORD ? "PASSWORD LOADED" : "NO PASSWORD");
       const mailOptions = {
        from: process.env.APP_EMAIL_ADDRESS, //sender
        to:userEmail,
        subject:subject,
        html:htmlTemplate,
       }
       await transporter.verify();
      console.log("SMTP Ready");

       const info = await transporter.sendMail(mailOptions);
       console.log("Email Sent: " + info.response);
    


    } catch (error) {
        console.log(error);
        throw new Error("internal Server Error (nodemailer)")
    }
}
