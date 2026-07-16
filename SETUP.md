# SigmaFlow Website - Setup & Deployment Guide

## Overview
This is a professional, multi-page React app built with responsive design, accessibility, and SEO optimization. The website includes:
- ✅ Multi-page routing (Home, Services, Pricing, Case Studies, Contact)
- ✅ Wine & Grey professional color scheme
- ✅ Responsive design (mobile-first)
- ✅ Pricing comparison table
- ✅ Testimonials & case studies
- ✅ Contact form with validation
- ✅ SEO-optimized structure
- ✅ Accessibility features (ARIA labels, semantic HTML)
- ✅ Performance optimized

---

## Quick Start (5 minutes)

### Option 1: Using Vite (Recommended)

```bash
# Create a new Vite React project
npm create vite@latest sigmaflow-website -- --template react
cd sigmaflow-website

# Install dependencies
npm install react-router-dom

# Copy the component file
cp sigmaflow-website.jsx src/App.jsx

# Start the development server
npm run dev
```

Then open `http://localhost:5173` in your browser.

### Option 2: Using Create React App

```bash
# Create project
npx create-react-app sigmaflow-website
cd sigmaflow-website

# Install router
npm install react-router-dom

# Copy the component
cp sigmaflow-website.jsx src/App.jsx

# Start
npm start
```

---

## Project Structure

```
sigmaflow-website/
├── src/
│   ├── App.jsx          # Main app file (contains all components)
│   ├── index.css        # Global styles (if needed)
│   └── main.jsx
├── package.json
└── vite.config.js       # Vite config
```

---

## Customization Guide

### 1. Update Company Information
Open `App.jsx` and update these sections:

**Contact Info (Line ~800)**
```javascript
<a href="mailto:hello@sigmaflow.ai">hello@sigmaflow.ai</a>
<a href="tel:+2348000000000">+234 800 000 0000</a>
```

**Office Location (Line ~810)**
Change from "Lagos Island, Lagos, Nigeria" to your actual location.

**Footer Links (Line ~1100)**
Update "About", "Blog", "Careers" links to point to your actual pages.

### 2. Update Colors
The entire color scheme is defined at the top. To change colors:

```javascript
const COLORS = {
  wine: '#6B2C3E',           // Primary color
  wine_light: '#8B3A50',     // Lighter shade
  wine_lighter: '#A85268',   // Even lighter
  grey_dark: '#4A4A4A',      // Dark grey
  grey_light: '#E8E8E8',     // Light grey
  grey_text: '#6B6B6B',      // Text grey
  white: '#FFFFFF',
  accent: '#D4A574',         // Accent color
};
```

### 3. Add Your Logo
Replace the text logo with an image:

```javascript
// Line ~100 - Header component
<Link to="/" style={styles.logo}>
  <img src="/logo.png" alt="SigmaFlow" style={{height: '40px'}} />
</Link>
```

### 4. Update Pricing Plans
Edit the `plans` array in the `PricingPage` component (Line ~500):

```javascript
const plans = [
  {
    name: 'Your Plan Name',
    price: '$X,XXX',
    period: '/month',
    description: 'Your description',
    features: ['Feature 1', 'Feature 2'],
    // ... etc
  },
];
```

### 5. Update Case Studies
Modify the `caseStudies` array in `CaseStudiesPage` (Line ~650):

```javascript
const caseStudies = [
  {
    company: 'Company Name',
    industry: 'Industry',
    challenge: 'What was the problem?',
    solution: 'How did you solve it?',
    results: ['Result 1', 'Result 2', 'Result 3'],
    metric: '75% improvement',
  },
];
```

### 6. Update Testimonials
Edit the `testimonials` array in `TestimonialsSection` (Line ~380):

```javascript
const testimonials = [
  {
    text: "Quote from customer...",
    author: 'Full Name',
    role: 'Title, Company',
  },
];
```

---

## SEO Optimization

### 1. Meta Tags
Update the meta tags in the `HomePage` component (Line ~120):

```javascript
useEffect(() => {
  document.title = 'SigmaFlow - AI Automation for HR & Customer Service';
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute('content', 'Your new description');
}, []);
```

### 2. Add to index.html
In your `public/index.html`, ensure these meta tags exist:

```html
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content="Automate HR and customer service with AI...">
  <meta property="og:title" content="SigmaFlow - AI Automation">
  <meta property="og:description" content="...">
  <meta property="og:image" content="https://yoursite.com/og-image.png">
  <meta name="keywords" content="HR automation, customer service automation, AI...">
</head>
```

### 3. Add Structured Data
Add this to your `public/index.html` inside `<head>`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "SigmaFlow",
  "url": "https://sigmaflow.ai",
  "logo": "https://sigmaflow.ai/logo.png",
  "description": "AI automation for HR and customer service",
  "contact": {
    "@type": "ContactPoint",
    "contactType": "Sales",
    "telephone": "+234-800-000-0000",
    "email": "hello@sigmaflow.ai"
  }
}
</script>
```

---

## Performance Optimization

### Already Implemented:
- ✅ Inline CSS (no external stylesheets)
- ✅ Responsive images ready
- ✅ Minimal dependencies (React Router only)
- ✅ No unused libraries
- ✅ Mobile-first design

### Further Optimization:
1. **Add Image Optimization**: Use next/image equivalent or optimize PNGs/JPGs
2. **Enable Gzip compression** on your server
3. **Add service worker** for offline support
4. **Code split** additional pages if needed

---

## Deployment

### Deploy to Vercel (Recommended for Vite)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Then drag & drop the dist/ folder to Netlify
```

### Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages
```

Update `package.json`:
```json
"homepage": "https://yourusername.github.io/sigmaflow-website",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Then:
```bash
npm run deploy
```

---

## Accessibility Features Included

✅ Semantic HTML (`<header>`, `<main>`, `<footer>`, `<section>`, `<article>`)
✅ ARIA labels on interactive elements
✅ Alt text on images (ready to add)
✅ Proper heading hierarchy (h1 → h2 → h3)
✅ Color contrast meets WCAG AA standards
✅ Keyboard navigation support
✅ Form labels properly associated with inputs
✅ Skip links ready to add (if needed)

---

## Responsive Design

The site is fully responsive with breakpoints at:
- **Mobile**: 375px - 767px
- **Tablet**: 768px - 1024px
- **Desktop**: 1025px+

All components use CSS Grid and Flexbox for adaptive layouts.

---

## Contact Form Integration

Currently, the contact form logs to console. To integrate with a backend:

**Option 1: EmailJS (No backend needed)**
```bash
npm install @emailjs/browser
```

Then update the form submission:
```javascript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e) => {
  e.preventDefault();
  await emailjs.send('service_id', 'template_id', formData);
  setSubmitted(true);
};
```

**Option 2: Your Backend API**
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
  setSubmitted(true);
};
```

---

## Analytics Integration

Add Google Analytics to `public/index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## Troubleshooting

### Blank Page?
- Check browser console for errors
- Ensure React is properly installed: `npm install react react-dom`
- Verify `react-router-dom` is installed: `npm install react-router-dom`

### Styles Not Applying?
- All styles are inline - they should work out of the box
- Clear browser cache (Ctrl+Shift+Delete)

### Mobile Menu Not Working?
- Check that `isOpen` state is being managed in Header component
- Ensure you're testing on actual mobile or using DevTools device emulation

### Form Not Submitting?
- Currently logs to console
- Follow the "Contact Form Integration" section above to connect to a real backend

---

## Version Info

- React: 18+
- React Router: 6+
- Node: 14+
- Browser Support: All modern browsers (Chrome, Firefox, Safari, Edge)

---

## Next Steps

1. ✅ Deploy to Vercel/Netlify
2. ✅ Set up custom domain
3. ✅ Connect contact form backend
4. ✅ Add Google Analytics
5. ✅ Set up email notifications for leads
6. ✅ Add blog section (optional)
7. ✅ Create social media links
8. ✅ Add video testimonials (optional)

---

## Support

For issues or customization help, refer to:
- React Docs: https://react.dev
- React Router: https://reactrouter.com
- Vite: https://vitejs.dev

Good luck with SigmaFlow! 🚀