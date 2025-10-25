# PL Catering - Notification System Setup

## 🚀 Quick Setup Guide

### 1. Email Configuration

To receive notifications, you need to configure your Gmail account:

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
3. **Update the configuration** in `index.js`:
   ```javascript
   const transporter = nodemailer.createTransporter({
     service: 'gmail',
     auth: {
       user: 'your-gmail@gmail.com', // Replace with your Gmail
       pass: 'your-16-digit-app-password', // Replace with your app password
     },
   });
   ```

### 2. Install Dependencies

Run this command in your project directory:
```bash
npm install express nodemailer cors
```

### 3. Start the Server

```bash
node index.js
```

The server will start on port 5000 and you'll see:
```
🚀 Server running on port 5000
📧 Notifications will be sent to: lakshmicatering774@gmail.com
🔔 Notification system is active
```

### 4. Access Your Dashboard

- **Main Website**: Open `index.html` in your browser
- **Notification Dashboard**: Open `notifications.html` in your browser
- **Server Status**: Visit `http://localhost:5000/notification-status`

## 📧 How Notifications Work

### When someone submits a booking form:
1. ✅ **You receive an email notification** with all booking details
2. ✅ **Customer receives a confirmation email** with booking details
3. ✅ **Notification appears in your dashboard** (notifications.html)

### When someone submits a contact form:
1. ✅ **You receive an email notification** with contact details
2. ✅ **Customer receives an auto-reply** thanking them
3. ✅ **Notification appears in your dashboard** (notifications.html)

## 🔧 Customization Options

### Change Notification Email
Edit this line in `index.js`:
```javascript
const OWNER_EMAIL = 'your-email@gmail.com'; // Change to your email
```

### Change Business Name
Edit this line in `index.js`:
```javascript
const OWNER_NAME = 'Your Business Name'; // Change to your business name
```

### Customize Email Templates
The notification emails use HTML templates. You can customize:
- Colors and styling
- Business logo
- Contact information
- Auto-reply messages

## 📱 Mobile Notifications

For mobile notifications, you can:
1. **Enable Gmail notifications** on your phone
2. **Use Gmail's priority inbox** to highlight catering emails
3. **Set up email filters** to organize notifications

## 🛠️ Troubleshooting

### Email not sending?
- Check your Gmail app password is correct
- Ensure 2-factor authentication is enabled
- Verify your Gmail account allows "less secure apps" or use app passwords

### Server not starting?
- Make sure Node.js is installed
- Check all dependencies are installed: `npm install`
- Verify port 5000 is not in use

### Notifications not appearing?
- Check the browser console for errors
- Verify the server is running
- Test the notification endpoint: `http://localhost:5000/notification-status`

## 📊 Dashboard Features

The notification dashboard (`notifications.html`) includes:
- 📈 **Statistics**: Total bookings, contacts, today's notifications
- 🔄 **Auto-refresh**: Updates every 30 seconds
- 📧 **Quick actions**: Reply via email, call customers
- 📅 **Timestamps**: When each notification was received
- ✅ **Status tracking**: Mark notifications as read

## 🔒 Security Notes

- Never commit your email password to version control
- Use environment variables for sensitive data in production
- Consider using a dedicated email service for production

## 🚀 Production Deployment

For production deployment:
1. Use a hosting service (Heroku, Vercel, etc.)
2. Set up environment variables for email credentials
3. Use a production email service (SendGrid, Mailgun, etc.)
4. Set up SSL/HTTPS for security
5. Configure domain and email settings

---

**Need help?** Check the console logs for detailed error messages or contact your developer. 