const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Notification configuration
const OWNER_EMAIL = 'lakshmicatering774@gmail.com'; // Your email to receive notifications
const OWNER_NAME = 'PL Catering'; // Your business name

// Configure email transport (update with real credentials)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com', // Update with your Gmail
    pass: 'your-app-password', // Use Gmail App Password for security
  },
});

// Function to send notification email
async function sendNotification(subject, content) {
  const mailOptions = {
    from: 'your-email@gmail.com', // Update with your Gmail
    to: OWNER_EMAIL,
    subject: `🔔 ${subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background: linear-gradient(120deg, orange, #ff5e62, #36d1c4); padding: 20px; border-radius: 10px; text-align: center;">
          <h1 style="color: white; margin: 0;">${OWNER_NAME}</h1>
          <p style="color: white; margin: 10px 0 0 0;">New Website Notification</p>
        </div>
        <div style="background: white; padding: 20px; border-radius: 10px; margin-top: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #009688; margin-top: 0;">${subject}</h2>
          ${content}
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 12px; margin: 0;">
            This notification was sent automatically from your catering website.
            <br>Time: ${new Date().toLocaleString()}
          </p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Notification sent: ${subject}`);
    return true;
  } catch (error) {
    console.error(`❌ Failed to send notification: ${error.message}`);
    return false;
  }
}

// Contact form endpoint
app.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // Send notification to owner
  const notificationContent = `
    <h3 style="color: #333;">New Contact Form Submission</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
    <p><strong>Message:</strong></p>
    <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 10px 0;">
      ${message.replace(/\n/g, '<br>')}
    </div>
    <p style="margin-top: 20px;">
      <a href="mailto:${email}" style="background: #009688; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reply to ${name}</a>
    </p>
  `;

  const notificationSent = await sendNotification('New Contact Form Submission', notificationContent);

  // Also send auto-reply to customer
  const customerMailOptions = {
    from: 'your-email@gmail.com', // Update with your Gmail
    to: email,
    subject: 'Thank you for contacting PL Catering',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(120deg, orange, #ff5e62, #36d1c4); padding: 20px; border-radius: 10px; text-align: center;">
          <h1 style="color: white; margin: 0;">PL Catering</h1>
        </div>
        <div style="background: white; padding: 20px; border-radius: 10px; margin-top: 20px;">
          <h2 style="color: #009688;">Thank you for contacting us!</h2>
          <p>Dear ${name},</p>
          <p>We have received your message and will get back to you as soon as possible.</p>
          <p>Your message:</p>
          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 10px 0;">
            ${message.replace(/\n/g, '<br>')}
          </div>
          <p>Best regards,<br>PL Catering Team</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(customerMailOptions);
    console.log(`✅ Auto-reply sent to customer: ${email}`);
  } catch (error) {
    console.error(`❌ Failed to send auto-reply: ${error.message}`);
  }

  if (notificationSent) {
    res.status(200).json({ message: 'Message sent successfully! We will contact you soon.' });
  } else {
    res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
});

// Booking form endpoint
app.post('/booking', async (req, res) => {
  const { name, email, phone, date, time, guests, message } = req.body;
  if (!name || !email || !phone || !date || !time || !guests) {
    return res.status(400).json({ error: 'All fields except message are required.' });
  }

  // Send notification to owner
  const notificationContent = `
    <h3 style="color: #333;">New Booking Request</h3>
    <div style="background: #e8f5e8; padding: 15px; border-radius: 5px; border-left: 4px solid #009688;">
      <p><strong>Customer Name:</strong> ${name}</p>
      <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
      <p><strong>Event Date:</strong> ${new Date(date).toLocaleDateString()}</p>
      <p><strong>Event Time:</strong> ${time}</p>
      <p><strong>Number of Guests:</strong> ${guests}</p>
      ${message ? `<p><strong>Additional Message:</strong></p><div style="background: #f5f5f5; padding: 10px; border-radius: 3px; margin: 5px 0;">${message.replace(/\n/g, '<br>')}</div>` : ''}
    </div>
    <div style="margin-top: 20px;">
      <a href="mailto:${email}" style="background: #009688; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin-right: 10px;">Reply to ${name}</a>
      <a href="tel:${phone}" style="background: #ff5e62; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Call ${name}</a>
    </div>
  `;

  const notificationSent = await sendNotification('New Booking Request', notificationContent);

  // Also send confirmation to customer
  const customerMailOptions = {
    from: 'your-email@gmail.com', // Update with your Gmail
    to: email,
    subject: 'Booking Request Received - PL Catering',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(120deg, orange, #ff5e62, #36d1c4); padding: 20px; border-radius: 10px; text-align: center;">
          <h1 style="color: white; margin: 0;">PL Catering</h1>
        </div>
        <div style="background: white; padding: 20px; border-radius: 10px; margin-top: 20px;">
          <h2 style="color: #009688;">Booking Request Confirmed!</h2>
          <p>Dear ${name},</p>
          <p>Thank you for choosing PL Catering for your event!</p>
          <div style="background: #f0f8ff; padding: 15px; border-radius: 5px; margin: 15px 0;">
            <h4 style="margin-top: 0; color: #333;">Booking Details:</h4>
            <p><strong>Event Date:</strong> ${new Date(date).toLocaleDateString()}</p>
            <p><strong>Event Time:</strong> ${time}</p>
            <p><strong>Number of Guests:</strong> ${guests}</p>
            ${message ? `<p><strong>Your Message:</strong> ${message}</p>` : ''}
          </div>
          <p>We have received your booking request and will review it shortly. You will receive a confirmation email within 24 hours with further details.</p>
          <p>If you have any urgent questions, please don't hesitate to contact us.</p>
          <p>Best regards,<br>PL Catering Team</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(customerMailOptions);
    console.log(`✅ Booking confirmation sent to customer: ${email}`);
  } catch (error) {
    console.error(`❌ Failed to send booking confirmation: ${error.message}`);
  }

  if (notificationSent) {
    res.status(200).json({ message: 'Booking request sent successfully! We will confirm your booking soon.' });
  } else {
    res.status(500).json({ error: 'Failed to send booking request. Please try again.' });
  }
});

// Notification status endpoint
app.get('/notification-status', (req, res) => {
  res.json({ 
    status: 'active', 
    ownerEmail: OWNER_EMAIL,
    message: 'Notification system is running' 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Notifications will be sent to: ${OWNER_EMAIL}`);
  console.log(`🔔 Notification system is active`);
}); 