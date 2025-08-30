
# Ubuy Authentication Form

A modern, responsive authentication form built with React and Tailwind CSS, featuring the authentic Ubuy branding and design.

## Features

- **Dual Authentication**: Login and Sign Up functionality
- **Multiple Auth Methods**: Password and OTP authentication options
- **Real reCAPTCHA Integration**: Google reCAPTCHA for bot protection
- **Social Login Links**: Direct links to Google, Facebook, Apple, and PayPal
- **Dark Mode Support**: Toggle between light and dark themes
- **Responsive Design**: Works perfectly on all device sizes
- **Authentic Ubuy Branding**: Official Ubuy logo and styling
- **Form Validation**: Real-time validation and error handling
- **Accessibility**: ARIA labels and keyboard navigation support

## Technologies Used

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **react-google-recaptcha** - Google reCAPTCHA integration
- **Vite** - Fast build tool and development server

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ubuy-form
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── AuthForm.jsx          # Main authentication form
│   ├── Input.jsx             # Reusable input component
│   ├── PasswordInput.jsx     # Password input with show/hide
│   ├── Button.jsx            # Reusable button component
│   ├── Toggle.jsx            # Toggle switch component
│   ├── SocialLogin.jsx       # Social login buttons
│   └── ReCaptcha.jsx         # reCAPTCHA integration
├── App.jsx                   # Main app component
├── index.css                 # Global styles and Tailwind
└── main.jsx                  # App entry point
```

## Features in Detail

### Authentication Options
- **Email/Password**: Traditional email and password login
- **Email/OTP**: One-time password authentication
- **Form Validation**: Real-time validation with error messages

### Security Features
- **reCAPTCHA**: Google reCAPTCHA integration for signup
- **Input Validation**: Email format and required field validation
- **Secure Links**: All external links open in new tabs with security attributes

### User Experience
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Smooth Animations**: Subtle transitions and hover effects
- **Accessibility**: Screen reader support and keyboard navigation

### Brand Integration
- **Authentic Ubuy Logo**: Official Ubuy branding with clickable link
- **Social Login Links**: Direct links to official platforms
- **Professional Design**: Clean, modern interface matching Ubuy's brand

## Configuration

### reCAPTCHA Setup
The project uses a test reCAPTCHA site key. For production use:

1. Register at [Google reCAPTCHA Admin](https://www.google.com/recaptcha/admin)
2. Get your site key and secret key
3. Update the site key in `src/components/ReCaptcha.jsx`

### Customization
- **Colors**: Modify Tailwind classes in components
- **Styling**: Update `src/index.css` for global styles
- **Branding**: Replace Ubuy logo and links as needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team.

---

Built with ❤️ for Ubuy
