

// const nodemailer = require('nodemailer');

// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     type: 'OAuth2',
//     user: process.env.USER_EMAIL,
//     clientId: process.env.CLIENT_ID,
//     clientSecret: process.env.CLIENT_SECRET,
//     refreshToken: process.env.REFRESH_TOKEN,
    
//   },
// });

// // Verify the connection configuration
// transporter.verify((error, success) => {
//   if (error) {
//     console.error('Error connecting to email server:', error);
//   } else {
//     console.log('Email server is ready to send messages');
//   }
// });

// // Function to send email
// const sendEmail = async (to, subject, text, html) => {
//   try {
//     const info = await transporter.sendMail({
//       from: `"Backend-ledger" <${process.env.USER_EMAIL}>`, // sender address
//       to, // list of receivers
//       subject, // Subject line
//       text, // plain text body
//       html, // html body
//     });

//     console.log('Message sent: %s', info.messageId);
//     console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
//   } catch (error) {
//     console.error('Error sending email:', error);
//   }
// };

// function sendEmailOnRegisteration(email){
// const to = email;
// const subject = "registeration successfull";
// const text="WELCOME TO BACKEND-LEDGER\n\nYour registeration at backend-ledger has been successfull\n\nThanks for your trust";
// const html=`<main>
//   <h1>WELCOME TO BACKEND-LEDGER</h1>
//   <p>Your registeration at backend-ledger has been successfull</p>
//   <p>Thanks for your trust</p>
// </main>`

// sendEmail(to,subject,text,html);


// }

// function sendEmailForCredit({toAccountEmail,fromAccountEmail,amount}){
//   const to=toAccountEmail;
//   const subject="amount is credited";
//   const text=`Welcome to backend-ledger\n\nin your account amount of ${amount} is credited from ${fromAccountEmail}\n\nplease verify the details`;
//   const html=`<main>
//   <h1>WELCOME TO BACKEND-LEDGER</h1>
//   <p>in your account amount of ${amount} is credited from ${fromAccountEmail}</p>
//   <p>Thanks for your trust</p>
//   </main>
//   `;

//   sendEmail(to,subject,text,html);

// }

// function sendEmailForDebit({toAccountEmail,fromAccountEmail,amount}){
//   const to=fromAccountEmail;
//   const subject="amount is debited";
//   const text=`Welcome to backend-ledger\n\nfrom your account amount of ${amount} is debited to ${toAccountEmail}\n\nplease verify the details`;
//   const html=`<main>
//   <h1>WELCOME TO BACKEND-LEDGER</h1>
//   <p>from your account amount of ${amount} is debited to ${fromAccountEmail}</p>
//   <p>please verify the details</p>
//   </main>
//   `;

//   sendEmail(to,subject,text,html);

// }

// module.exports = {sendEmailOnRegisteration,sendEmailForCredit,sendEmailForDebit};