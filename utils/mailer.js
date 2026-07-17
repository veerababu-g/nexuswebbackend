const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Sends you (NOTIFY_EMAIL) an alert whenever someone submits the contact form.
async function sendSubmissionAlert(submission) {
  const { name, email, phone, service, message } = submission;

  await transporter.sendMail({
    from: `"NexusWeb Website" <${process.env.SMTP_USER}>`,
    to: process.env.NOTIFY_EMAIL,
    replyTo: email,
    subject: `New enquiry from ${name}${service ? ` — ${service}` : ''}`,
    text:
`New contact form submission on NexusWeb:

Name: ${name}
Email: ${email}
Phone: ${phone || '-'}
Interested in: ${service || '-'}

Message:
${message}
`,
    html:
`<h2>New contact form submission</h2>
<p><b>Name:</b> ${name}<br/>
<b>Email:</b> ${email}<br/>
<b>Phone:</b> ${phone || '-'}<br/>
<b>Interested in:</b> ${service || '-'}</p>
<p><b>Message:</b><br/>${message.replace(/\n/g, '<br/>')}</p>`
  });
}

module.exports = { sendSubmissionAlert };
