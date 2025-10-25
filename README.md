# PL Catering - Premium Catering Services

A comprehensive catering website with notification system for PL Catering Services.

## Features

- **Modern Responsive Website**: Beautiful, mobile-friendly design
- **Booking System**: Online booking functionality for catering services
- **Menu Display**: Interactive menu showcasing various catering options
- **Contact Form**: Easy contact and inquiry system
- **Notification System**: Email notifications for bookings and inquiries
- **About Page**: Information about the catering services

## Project Structure

```
├── index.html          # Main homepage
├── about.html          # About page
├── booking.html        # Booking page
├── contact.html        # Contact page
├── menu.html          # Menu page
├── notifications.html  # Notifications page
├── index.js           # Server-side JavaScript (Node.js)
├── package.json       # Project dependencies
└── project1/          # Additional project files
    ├── booking.html
    ├── booking.js
    ├── index.html
    ├── movie.html
    ├── movies.js
    ├── seat.js
    └── style.css
```

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express.js
- **Email Service**: Nodemailer
- **Styling**: Custom CSS with modern design principles

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd catering-sriram
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Access the website**
   - Open your browser and navigate to `http://localhost:3000`

## Configuration

### Email Notifications

To enable email notifications, you'll need to configure your email settings in the server code. Update the email configuration in `index.js` with your SMTP settings.

## Features Overview

### Homepage (`index.html`)
- Hero section with company introduction
- Services overview
- Featured menu items
- Contact information
- Responsive navigation

### Booking System (`booking.html`)
- Online booking form
- Date and time selection
- Service type selection
- Guest count input
- Special requirements field

### Menu Page (`menu.html`)
- Comprehensive menu display
- Category-wise organization
- Pricing information
- Special dietary options

### Contact Page (`contact.html`)
- Contact form
- Business information
- Location details
- Social media links

### Notification System
- Email notifications for new bookings
- Contact form submissions
- Automated responses

## Development

### Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (currently not implemented)

### Requirements

- Node.js >= 14.0.0
- npm or yarn package manager

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the package.json file for details.

## Contact

**PL Catering**
- Website: [Your Website URL]
- Email: [Your Email]
- Phone: [Your Phone Number]

## Acknowledgments

- Built with modern web technologies
- Responsive design for all devices
- Professional catering service presentation
