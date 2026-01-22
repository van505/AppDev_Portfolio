# Van Dexter Balbuena - Professional Portfolio

A modern, responsive portfolio website built with React and Vite, featuring smooth animations, light/dark mode, and email contact functionality.

## 🚀 Features

- **Modern Design**: Clean and professional UI with gradient accents
- **Light/Dark Mode**: Toggle between light and dark themes with persistent storage
- **Responsive Layout**: Mobile-first design that works on all devices
- **Smooth Animations**: Subtle animations using Framer Motion for enhanced UX
- **Photo Upload**: Upload and display your profile photo
- **Email Contact Form**: Send messages directly with form validation
- **Social Links**: Quick links to GitHub, LinkedIn, and Twitter
- **Fast Performance**: Built with Vite for optimal loading speeds

## 📋 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with theme toggle
│   ├── Hero.jsx            # Landing section with CTA
│   ├── About.jsx           # About section with photo upload
│   ├── Projects.jsx        # Featured projects showcase
│   ├── Skills.jsx          # Skills by category
│   ├── Contact.jsx         # Contact form with email integration
│   └── Footer.jsx          # Footer with social links
├── App.jsx                 # Main app component with theme management
├── App.css                 # Global styles and theme variables
└── index.css               # Base styles
```

## 🛠️ Installation

1. Clone or navigate to the project directory:
```bash
cd balbuena_portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 📦 Dependencies

- **react**: ^18.0.0 - UI library
- **react-dom**: ^18.0.0 - React DOM rendering
- **framer-motion**: ^11.0.0 - Animation library
- **react-icons**: ^4.11.0 - Icon library
- **axios**: ^1.6.0 - HTTP client for API calls
- **vite**: ^7.0.0 - Build tool

## 🎨 Customization

### Update Personal Information

Edit the following components to add your information:

- **[Hero.jsx](src/components/Hero.jsx)**: Update name, subtitle, and social links
- **[About.jsx](src/components/About.jsx)**: Add your bio and download resume button
- **[Projects.jsx](src/components/Projects.jsx)**: Add your projects with descriptions
- **[Skills.jsx](src/components/Skills.jsx)**: List your technical skills
- **[Contact.jsx](src/components/Contact.jsx)**: Update contact information and email endpoint

### Configure Email Service

The contact form is currently set up for integration with an email service. To enable email functionality:

1. Choose an email service (EmailJS, SendGrid, your own backend, etc.)
2. Update the API endpoint in [Contact.jsx](src/components/Contact.jsx)
3. Replace the placeholder email (`vandexter.balbuena@example.com`)

Example with EmailJS:
```javascript
// Install EmailJS: npm install @emailjs/browser
import emailjs from '@emailjs/browser';

// Configure and send email
emailjs.sendForm('service_id', 'template_id', form, 'public_key')
```

### Customize Colors

Edit the CSS variables in [App.css](src/App.css):

```css
:root {
  --primary-color: #6366f1;     /* Main brand color */
  --secondary-color: #ec4899;   /* Accent color */
  --text-light: #1f2937;        /* Light mode text */
  --text-dark: #f3f4f6;         /* Dark mode text */
  --bg-light: #ffffff;          /* Light mode background */
  --bg-dark: #111827;           /* Dark mode background */
}
```

## 🌓 Theme System

The portfolio includes a built-in theme system:

- **Auto-detection**: Checks user's system preference on first visit
- **Persistent Storage**: Saves theme preference to localStorage
- **Smooth Transitions**: All color changes animate smoothly
- **Complete Coverage**: All components support both themes

## 📱 Responsive Breakpoints

- **Desktop**: Full layout (1024px+)
- **Tablet**: Optimized grid layout (768px - 1023px)
- **Mobile**: Single column layout (<768px)

## 🚀 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

1. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/balbuena_portfolio"
}
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Deploy:
```bash
npm run build
npm run deploy
```

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Van Dexter Balbuena - Full-Stack Developer

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!
