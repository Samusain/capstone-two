import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import SigmaLogo from './images/Sigmaflow-logo.png'

// Color scheme: Wine (#6B2C3E, #8B3A50) + Grey (#4A4A4A, #E8E8E8)
const COLORS = {
  wine: '#6B2C3E',
  wine_light: '#8B3A50',
  wine_lighter: '#A85268',
  grey_dark: '#4A4A4A',
  grey_light: '#E8E8E8',
  grey_text: '#6B6B6B',
  white: '#FFFFFF',
  accent: '#D4A574',
};

// ==================== Header / Navigation ====================
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/case-studies', label: 'Case Studies' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header style={styles.header}>
      <nav style={styles.navbar}>
        <div style={styles.navContainer}>
          <Link to="/" style={styles.logo}>
            <img src={SigmaLogo} alt="sigmaflow-logo" style={styles.logoImg} />
          </Link>

          {/* Desktop Navigation */}
          <div className="nav-links" style={styles.navLinks}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  ...styles.navLink,
                  ...(isActive(link.path) && styles.navLinkActive),
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contact" style={styles.ctaButton}>
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`menu-button${isOpen ? ' open' : ''}`}
            style={styles.menuButton}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            ☰
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="mobile-menu" style={styles.mobileMenu}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={styles.mobileNavLink}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contact" style={styles.ctaButton}>
              Get Started
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

// ==================== Home Page ====================
const HomePage = () => {
  return (
    <>
      <section style={styles.hero}>
        <div style={styles.container}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>
              Automate Your HR & Customer Service Today
            </h1>
            <p style={styles.heroSubtitle}>
              Reduce operational costs by up to 60% with intelligent AI automation. SigmaFlow helps enterprises scale without scaling headcount.
            </p>
            <div style={styles.heroButtons}>
              <Link to="/contact" style={styles.primaryButton}>
                Schedule Demo
              </Link>
              <Link to="/case-studies" style={styles.secondaryButton}>
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Why Choose SigmaFlow?</h2>
          <div style={styles.featureGrid}>
            {[
              {
                title: 'Faster Processing',
                description: 'Handle 10x more customer inquiries without hiring additional staff.',
              },
              {
                title: 'Reduced Costs',
                description: 'Eliminate repetitive tasks and redeploy your team to strategic work.',
              },
              {
                title: 'Zero Downtime',
                description: 'Seamless integration with your existing HR and support systems.',
              },
              {
                title: 'Enterprise-Grade Security',
                description: 'GDPR compliant, ISO 27001 certified, with enterprise SLAs.',
              },
            ].map((feature, idx) => (
              <div key={idx} style={styles.featureCard}>
                <h3 style={styles.featureTitle}>{feature.title}</h3>
                <p style={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <h2 style={styles.ctaTitle}>Ready to Transform Your Operations?</h2>
          <p style={styles.ctaText}>
            Join 200+ companies automating their workflows with SigmaFlow.
          </p>
          <Link to="/contact" style={styles.primaryButton}>
            Start Your Free Trial
          </Link>
        </div>
      </section>
    </>
  );
};

// ==================== Services Page ====================
const ServicesPage = () => {
  const services = [
    {
      category: 'HR Automation',
      items: [
        {
          title: 'Resume Screening',
          description: 'AI-powered CV parsing and ranking. Automatically identify top candidates and reduce time-to-hire by 70%.',
        },
        {
          title: 'Employee Onboarding',
          description: 'Automate new hire workflows, document verification, and orientation tasks.',
        },
        {
          title: 'Performance Management',
          description: 'Intelligent performance review distribution, feedback collection, and analytics.',
        },
        {
          title: 'Leave & Payroll',
          description: 'Automate leave requests, approvals, and payroll reconciliation workflows.',
        },
      ],
    },
    {
      category: 'Customer Service Automation',
      items: [
        {
          title: 'Intelligent Chatbots',
          description: 'AI conversational agents handling 80% of support queries without human intervention.',
        },
        {
          title: 'Ticket Routing',
          description: 'Automatically categorize and route support tickets to the right department.',
        },
        {
          title: 'Response Generation',
          description: 'Generate accurate responses to common customer inquiries in milliseconds.',
        },
        {
          title: 'Sentiment Analysis',
          description: 'Identify frustrated customers and escalate priority issues in real-time.',
        },
      ],
    },
  ];

  return (
    <div style={styles.pageWrapper}>
      <section style={styles.servicesHero}>
        <div style={styles.container}>
          <h1 style={styles.pageTitle}>Our Services</h1>
          <p style={styles.pageSubtitle}>
            Enterprise-grade automation solutions tailored to your business needs.
          </p>
        </div>
      </section>

      {services.map((service, idx) => (
        <section key={idx} style={idx % 2 === 0 ? styles.serviceSection : { ...styles.serviceSection, backgroundColor: COLORS.grey_light }}>
          <div style={styles.container}>
            <h2 style={styles.serviceCategoryTitle}>{service.category}</h2>
            <div style={styles.serviceGrid}>
              {service.items.map((item, itemIdx) => (
                <div key={itemIdx} style={styles.serviceCard}>
                  <h3 style={styles.serviceCardTitle}>{item.title}</h3>
                  <p style={styles.serviceCardDescription}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Custom Solutions */}
      <section style={styles.customSolutions}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Custom Solutions</h2>
          <p style={styles.sectionDescription}>
            Every business is unique. We build bespoke automation workflows tailored to your specific processes and integration requirements.
          </p>
          <Link to="/contact" style={styles.primaryButton}>
            Discuss Custom Automation
          </Link>
        </div>
      </section>
    </div>
  );
};

// ==================== Pricing Page ====================
const PricingPage = () => {
  const plans = [
    {
      name: 'Starter',
      price: '$2,999',
      period: '/month',
      description: 'Perfect for small teams getting started',
      features: [
        'Up to 10,000 automation runs/month',
        'One integration',
        'Email support',
        'Basic analytics',
        'Single workflow',
      ],
      cta: 'Start Free Trial',
      highlight: false,
    },
    {
      name: 'Professional',
      price: '$7,999',
      period: '/month',
      description: 'For growing teams and departments',
      features: [
        'Up to 50,000 automation runs/month',
        'Up to 5 integrations',
        'Priority email & chat support',
        'Advanced analytics & reporting',
        'Up to 10 workflows',
        'Custom fields & variables',
        'Audit logs',
      ],
      cta: 'Start Free Trial',
      highlight: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'For large-scale enterprise deployments',
      features: [
        'Unlimited automation runs',
        'Unlimited integrations',
        '24/7 phone & dedicated support',
        'Custom integrations & workflows',
        'SLA guarantees',
        'Advanced security features',
        'Custom contract terms',
        'Dedicated account manager',
      ],
      cta: 'Contact Sales',
      highlight: false,
    },
  ];

  return (
    <div style={styles.pageWrapper}>
      <section style={styles.pricingHero}>
        <div style={styles.container}>
          <h1 style={styles.pageTitle}>Simple, Transparent Pricing</h1>
          <p style={styles.pageSubtitle}>
            Choose the plan that scales with your business. No hidden fees.
          </p>
        </div>
      </section>

      <section style={styles.pricingSection}>
        <div style={styles.container}>
          <div style={styles.pricingGrid}>
            {plans.map((plan, idx) => (
              <div
                key={idx}
                style={{
                  ...styles.pricingCard,
                  ...(plan.highlight && styles.pricingCardHighlight),
                }}
              >
                {plan.highlight && <div style={styles.recommendedBadge}>Most Popular</div>}
                <h3 style={styles.planName}>{plan.name}</h3>
                <p style={styles.planDescription}>{plan.description}</p>
                <div style={styles.priceBlock}>
                  <span style={styles.price}>{plan.price}</span>
                  <span style={styles.period}>{plan.period}</span>
                </div>
                <button style={{...styles.primaryButton, width: '100%', marginBottom: '24px'}}>{plan.cta}</button>
                <ul style={styles.featureList}>
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} style={styles.featureListItem}>
                      <span style={styles.checkmark}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section style={styles.comparisonSection}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Feature Comparison</h2>
          <div style={styles.comparisonTableWrapper}>
            <table style={styles.comparisonTable}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.tableHeaderCell}>Feature</th>
                  <th style={styles.tableHeaderCell}>Starter</th>
                  <th style={styles.tableHeaderCell}>Professional</th>
                  <th style={styles.tableHeaderCell}>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Automation Runs', starter: '10K/mo', pro: '50K/mo', ent: 'Unlimited' },
                  { feature: 'Integrations', starter: '1', pro: '5', ent: 'Unlimited' },
                  { feature: 'Support', starter: 'Email', pro: 'Priority', ent: '24/7 Phone' },
                  { feature: 'Workflows', starter: '1', pro: '10', ent: 'Unlimited' },
                  { feature: 'Analytics', starter: 'Basic', pro: 'Advanced', ent: 'Custom' },
                  { feature: 'Audit Logs', starter: 'No', pro: 'Yes', ent: 'Yes' },
                  { feature: 'SLA Guarantee', starter: 'No', pro: 'No', ent: 'Yes' },
                  { feature: 'Dedicated Manager', starter: 'No', pro: 'No', ent: 'Yes' },
                ].map((row, idx) => (
                  <tr key={idx} style={idx % 2 === 0 ? styles.tableRowEven : styles.tableRowOdd}>
                    <td style={styles.tableCell}><strong>{row.feature}</strong></td>
                    <td style={styles.tableCell}>{row.starter}</td>
                    <td style={styles.tableCell}>{row.pro}</td>
                    <td style={styles.tableCell}>{row.ent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

// ==================== Case Studies Page ====================
const CaseStudiesPage = () => {
  const caseStudies = [
    {
      company: 'TechCorp Nigeria',
      industry: 'Technology',
      challenge: 'Processing 500+ job applications monthly with a small HR team',
      solution: 'Implemented AI resume screening and automated interview scheduling',
      results: [
        'Reduced hiring cycle from 45 days to 12 days',
        'Saved $80K annually in HR overtime',
        'Improved candidate experience with 48-hour feedback',
      ],
      metric: '75% time saved',
    },
    {
      company: 'Lagos Fintech Solutions',
      industry: 'Financial Services',
      challenge: 'Customer support team overwhelmed with repetitive inquiries',
      solution: 'Deployed AI chatbot handling account inquiries, transaction status, and dispute reports',
      results: [
        'Resolved 85% of tickets without human intervention',
        'Reduced average response time from 6 hours to 2 minutes',
        'Increased customer satisfaction score by 34%',
      ],
      metric: '85% automation rate',
    },
    {
      company: 'E-Commerce Africa',
      industry: 'E-commerce',
      challenge: '10,000+ daily customer service tickets across multiple channels',
      solution: 'Automated ticket categorization, routing, and initial response generation',
      results: [
        'Processed 3x more tickets with same team size',
        'Reduced CSAT response time by 80%',
        'Handled 60% of tickets fully automated',
      ],
      metric: '60% full automation',
    },
  ];

  return (
    <div style={styles.pageWrapper}>
      <section style={styles.caseStudiesHero}>
        <div style={styles.container}>
          <h1 style={styles.pageTitle}>Case Studies</h1>
          <p style={styles.pageSubtitle}>
            Real results from companies automating with SigmaFlow.
          </p>
        </div>
      </section>

      <section style={styles.caseStudiesSection}>
        <div style={styles.container}>
          <div style={styles.caseStudiesGrid}>
            {caseStudies.map((study, idx) => (
              <article key={idx} style={styles.caseStudyCard}>
                <div style={styles.caseStudyHeader}>
                  <h3 style={styles.caseStudyCompany}>{study.company}</h3>
                  <span style={styles.caseStudyIndustry}>{study.industry}</span>
                </div>

                <div style={styles.caseStudySection}>
                  <h4 style={styles.caseStudyLabel}>Challenge</h4>
                  <p style={styles.caseStudyText}>{study.challenge}</p>
                </div>

                <div style={styles.caseStudySection}>
                  <h4 style={styles.caseStudyLabel}>Solution</h4>
                  <p style={styles.caseStudyText}>{study.solution}</p>
                </div>

                <div style={styles.caseStudyResults}>
                  <h4 style={styles.caseStudyLabel}>Results</h4>
                  <ul style={styles.resultsList}>
                    {study.results.map((result, rIdx) => (
                      <li key={rIdx} style={styles.resultItem}>
                        {result}
                      </li>
                    ))}
                  </ul>
                  <div style={styles.metricBox}>
                    <span style={styles.metric}>{study.metric}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <h2 style={styles.ctaTitle}>Want Similar Results?</h2>
          <Link to="/contact" style={styles.primaryButton}>
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

// ==================== Testimonials Section ====================
const TestimonialsSection = () => {
  const testimonials = [
    {
      text: "SigmaFlow reduced our hiring cycle by 65%. We're now filling positions in weeks instead of months.",
      author: 'Chioma Okafor',
      role: 'HR Director, TechCorp Nigeria',
    },
    {
      text: 'The customer service automation is incredible. We handle 5x more inquiries without adding staff.',
      author: 'Tunde Adeyemi',
      role: 'Operations Manager, Lagos Fintech',
    },
    {
      text: "Best investment we've made. The ROI was positive in month two. Highly recommend.",
      author: 'Zainab Hassan',
      role: 'CEO, E-Commerce Africa',
    },
  ];

  return (
    <section style={styles.testimonialSection}>
      <div style={styles.container}>
        <h2 style={styles.sectionTitle}>What Our Clients Say</h2>
        <div style={styles.testimonialGrid}>
          {testimonials.map((testimonial, idx) => (
            <div key={idx} style={styles.testimonialCard}>
              <p style={styles.testimonialText}>"{testimonial.text}"</p>
              <div style={styles.testimonialAuthor}>
                <p style={styles.authorName}>{testimonial.author}</p>
                <p style={styles.authorRole}>{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== Contact Page ====================
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', company: '', phone: '', message: '' });
  };

  return (
    <div style={styles.pageWrapper}>
      <section style={styles.contactHero}>
        <div style={styles.container}>
          <h1 style={styles.pageTitle}>Get in Touch</h1>
          <p style={styles.pageSubtitle}>
            Let's discuss how SigmaFlow can automate your workflows.
          </p>
        </div>
      </section>

      <section style={styles.contactSection}>
        <div style={styles.container}>
          <div style={styles.contactGrid}>
            <div style={styles.contactForm}>
              <h2 style={styles.formTitle}>Send us a Message</h2>
              {submitted && (
                <div style={styles.successMessage}>
                  ✓ Thank you! We'll be in touch within 24 hours.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div style={styles.formGroup}>
                  <label style={styles.label} htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={styles.input}
                    placeholder="Your name"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label} htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={styles.input}
                    placeholder="your@email.com"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label} htmlFor="company">Company</label>
                  <input
                    id="company"
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    style={styles.input}
                    placeholder="Your company name"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label} htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    style={styles.input}
                    placeholder="+234 80 0000 0000"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label} htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    style={{...styles.input, minHeight: '120px', fontFamily: 'inherit'}}
                    placeholder="Tell us about your automation needs..."
                  />
                </div>

                <button type="submit" style={styles.primaryButton}>
                  Send Message
                </button>
              </form>
            </div>

            <div style={styles.contactInfo}>
              <h2 style={styles.formTitle}>Contact Information</h2>
              <div style={styles.infoBlock}>
                <h4 style={styles.infoTitle}>Email</h4>
                <p><a href="mailto:hello@sigmaflow.ai" style={styles.link}>hello@sigmaflow.ai</a></p>
              </div>
              <div style={styles.infoBlock}>
                <h4 style={styles.infoTitle}>Phone</h4>
                <p><a href="tel:+2348000000000" style={styles.link}>+234 800 000 0000</a></p>
              </div>
              <div style={styles.infoBlock}>
                <h4 style={styles.infoTitle}>Office</h4>
                <p>Lagos Island, Lagos, Nigeria</p>
              </div>
              <div style={styles.infoBlock}>
                <h4 style={styles.infoTitle}>Hours</h4>
                <p>Monday - Friday: 9:00 AM - 6:00 PM WAT<br/>Saturday & Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ==================== Footer ====================
const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.footerGrid}>
          <div style={styles.footerSection}>
            <h4 style={styles.footerTitle}>SigmaFlow</h4>
            <p style={styles.footerText}>
              Intelligent automation for HR and customer service teams.
            </p>
          </div>
          <div style={styles.footerSection}>
            <h4 style={styles.footerTitle}>Product</h4>
            <ul style={styles.footerLinks}>
              <li><Link to="/services" style={styles.footerLink}>Services</Link></li>
              <li><Link to="/pricing" style={styles.footerLink}>Pricing</Link></li>
              <li><Link to="/case-studies" style={styles.footerLink}>Case Studies</Link></li>
            </ul>
          </div>
          <div style={styles.footerSection}>
            <h4 style={styles.footerTitle}>Company</h4>
            <ul style={styles.footerLinks}>
              <li><a href="#" style={styles.footerLink}>About</a></li>
              <li><a href="#" style={styles.footerLink}>Blog</a></li>
              <li><a href="#" style={styles.footerLink}>Careers</a></li>
            </ul>
          </div>
          <div style={styles.footerSection}>
            <h4 style={styles.footerTitle}>Legal</h4>
            <ul style={styles.footerLinks}>
              <li><a href="#" style={styles.footerLink}>Privacy</a></li>
              <li><a href="#" style={styles.footerLink}>Terms</a></li>
              <li><a href="#" style={styles.footerLink}>Security</a></li>
            </ul>
          </div>
        </div>
        <div style={styles.footerDivider} />
        <div style={styles.footerBottom}>
          <p style={styles.footerCopy}>
            © 2024 SigmaFlow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// ==================== Main App ====================
export default function App() {
  useEffect(() => {
    // Set page title and meta tags for SEO
    const updateMetaTags = (title, description) => {
      document.title = title;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) metaDescription.setAttribute('content', description);
    };

    updateMetaTags(
      'SigmaFlow - AI Automation for HR & Customer Service',
      'Automate your HR and customer service workflows with intelligent AI. Reduce costs by 60% and scale without hiring. Try SigmaFlow free.'
    );
  }, []);

  return (
    <Router>
      <div style={styles.appContainer}>
        <Header />
        <main style={styles.main}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

// ==================== Styles ====================
const styles = {
  appContainer: {
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    color: COLORS.grey_dark,
    backgroundColor: COLORS.white,
    lineHeight: '1.6',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  main: {
    minHeight: 'calc(100vh - 200px)',
  },

  // Header
  header: {
    backgroundColor: COLORS.white,
    borderBottom: `1px solid ${COLORS.grey_light}`,
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  navbar: {
    padding: '0 20px',
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '70px',
  },
  logo: {
    textDecoration: 'none',
  },
  logoImg: {
    maxWidth: '70px',
    width: '100%',
    // height: '30%',
  },
  navLinks: {
    display: 'flex',
    gap: '32px',
    alignItems: 'center',
  },
  navLink: {
    textDecoration: 'none',
    color: COLORS.grey_dark,
    fontWeight: '500',
    fontSize: '14px',
    transition: 'color 0.3s',
    cursor: 'pointer',
  },
  navLinkActive: {
    color: COLORS.wine,
    borderBottom: `2px solid ${COLORS.wine}`,
    paddingBottom: '4px',
  },
  menuButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: COLORS.wine,
    padding: '8px',
    lineHeight: '1',
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    padding: '16px 0',
    borderTop: `1px solid ${COLORS.grey_light}`,
  },
  mobileNavLink: {
    textDecoration: 'none',
    color: COLORS.grey_dark,
    fontWeight: '500',
    padding: '8px 0',
  },

  // Buttons
  primaryButton: {
    backgroundColor: COLORS.wine_lighter,
    color: COLORS.white,
    padding: '12px 28px',
    textDecoration: 'none',
    borderRadius: '4px',
    fontWeight: '600',
    fontSize: '14px',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    display: 'inline-block',
  },

  secondaryButton: {
    backgroundColor: 'transparent',
    color: COLORS.grey_light,
    padding: '12px 28px',
    textDecoration: 'none',
    borderRadius: '4px',
    fontWeight: '600',
    fontSize: '14px',
    border: `2px solid ${COLORS.wine_lighter}`,
    cursor: 'pointer',
    transition: 'all 0.3s',
    display: 'inline-block',
  },
  ctaButton: {
    backgroundColor: COLORS.wine,
    color: COLORS.white,
    padding: '10px 20px',
    textDecoration: 'none',
    borderRadius: '4px',
    fontWeight: '600',
    fontSize: '10px',
    border: 'none',
    cursor: 'pointer',
  },

  // Hero Section
  hero: {
    backgroundColor: COLORS.wine_light,
    color: COLORS.white,
    padding: '100px 20px',
    textAlign: 'center',
  },
  heroContent: {
    flex: 'flex column',
    alignItems: 'left',
    maxWidth: '700px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: '48px',
    fontWeight: '700',
    marginBottom: '20px',
    lineHeight: '1.2',
  },
  heroSubtitle: {
    fontSize: '18px',
    marginBottom: '32px',
    opacity: '0.95',
  },
  heroButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },

  // Features
  features: {
    padding: '80px 20px',
    backgroundColor: COLORS.white,
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '32px',
    marginTop: '48px',
  },
  featureCard: {
    padding: '32px',
    backgroundColor: COLORS.grey_light,
    borderRadius: '8px',
    borderLeft: `4px solid ${COLORS.wine}`,
  },
  featureTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '12px',
    color: COLORS.wine,
  },
  featureDescription: {
    fontSize: '14px',
    color: COLORS.grey_text,
  },

  // Section Styles
  sectionTitle: {
    fontSize: '36px',
    fontWeight: '700',
    textAlign: 'center',
    color: COLORS.wine,
    marginBottom: '16px',
  },
  sectionDescription: {
    fontSize: '16px',
    textAlign: 'center',
    color: COLORS.grey_text,
    maxWidth: '600px',
    margin: '0 auto 32px',
  },

  // Testimonials
  testimonialSection: {
    padding: '80px 20px',
    backgroundColor: COLORS.grey_light,
  },
  testimonialGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '32px',
    marginTop: '48px',
  },
  testimonialCard: {
    backgroundColor: COLORS.white,
    padding: '32px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  testimonialText: {
    fontSize: '16px',
    fontStyle: 'italic',
    marginBottom: '20px',
    color: COLORS.grey_dark,
  },
  testimonialAuthor: {
    borderTop: `1px solid ${COLORS.grey_light}`,
    paddingTop: '16px',
  },
  authorName: {
    fontSize: '14px',
    fontWeight: '600',
    color: COLORS.wine,
    margin: '0 0 4px 0',
  },
  authorRole: {
    fontSize: '12px',
    color: COLORS.grey_text,
    margin: 0,
  },

  // CTA Section
  ctaSection: {
    padding: '80px 20px',
    backgroundColor: COLORS.wine,
    color: COLORS.white,
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '36px',
    fontWeight: '700',
    marginBottom: '16px',
  },
  ctaText: {
    fontSize: '18px',
    marginBottom: '32px',
    opacity: '0.95',
  },

  // Page Wrapper
  pageWrapper: {
    backgroundColor: COLORS.white,
  },
  pageTitle: {
    fontSize: '42px',
    fontWeight: '700',
    color: COLORS.wine,
    marginBottom: '16px',
  },
  pageSubtitle: {
    fontSize: '18px',
    color: COLORS.grey_text,
  },

  // Services Page
  servicesHero: {
    padding: '60px 20px',
    backgroundColor: `linear-gradient(135deg, ${COLORS.wine} 0%, ${COLORS.wine_light} 100%)`,
    color: COLORS.white,
  },
  serviceSection: {
    padding: '60px 20px',
    backgroundColor: COLORS.white,
  },
  serviceCategoryTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: COLORS.wine,
    marginBottom: '32px',
  },
  serviceGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '32px',
  },
  serviceCard: {
    padding: '24px',
    backgroundColor: COLORS.white,
    border: `1px solid ${COLORS.grey_light}`,
    borderRadius: '8px',
    transition: 'transform 0.3s, box-shadow 0.3s',
  },
  serviceCardTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '12px',
    color: COLORS.wine,
  },
  serviceCardDescription: {
    fontSize: '14px',
    color: COLORS.grey_text,
  },
  customSolutions: {
    padding: '80px 20px',
    backgroundColor: COLORS.grey_light,
    textAlign: 'center',
  },

  // Pricing Page
  pricingHero: {
    padding: '60px 20px',
    backgroundColor: `linear-gradient(135deg, ${COLORS.wine} 0%, ${COLORS.wine_light} 100%)`,
    color: COLORS.white,
  },
  pricingSection: {
    padding: '80px 20px',
  },
  pricingGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '32px',
  },
  pricingCard: {
    padding: '40px',
    border: `1px solid ${COLORS.grey_light}`,
    borderRadius: '8px',
    backgroundColor: COLORS.white,
    position: 'relative',
    transition: 'transform 0.3s, box-shadow 0.3s',
  },
  pricingCardHighlight: {
    borderColor: COLORS.wine,
    boxShadow: `0 8px 24px rgba(107, 44, 62, 0.15)`,
    transform: 'scale(1.05)',
  },
  recommendedBadge: {
    position: 'absolute',
    top: '-12px',
    right: '20px',
    backgroundColor: COLORS.wine,
    color: COLORS.white,
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
  },
  planName: {
    fontSize: '24px',
    fontWeight: '700',
    color: COLORS.wine,
    marginBottom: '8px',
  },
  planDescription: {
    fontSize: '14px',
    color: COLORS.grey_text,
    marginBottom: '24px',
  },
  priceBlock: {
    marginBottom: '24px',
  },
  price: {
    fontSize: '42px',
    fontWeight: '700',
    color: COLORS.wine,
  },
  period: {
    fontSize: '14px',
    color: COLORS.grey_text,
    marginLeft: '8px',
  },
  featureList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  featureListItem: {
    fontSize: '14px',
    color: COLORS.grey_dark,
    marginBottom: '12px',
    paddingLeft: '24px',
    position: 'relative',
  },
  checkmark: {
    position: 'absolute',
    left: 0,
    color: COLORS.wine,
    fontWeight: 'bold',
  },

  // Comparison Table
  comparisonSection: {
    padding: '80px 20px',
    backgroundColor: COLORS.grey_light,
  },
  comparisonTableWrapper: {
    overflowX: 'auto',
    marginTop: '32px',
  },
  comparisonTable: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: COLORS.white,
  },
  tableHeader: {
    backgroundColor: COLORS.wine,
    color: COLORS.white,
  },
  tableHeaderCell: {
    padding: '16px',
    textAlign: 'left',
    fontWeight: '600',
  },
  tableCell: {
    padding: '14px 16px',
    fontSize: '14px',
  },
  tableRowEven: {
    backgroundColor: COLORS.white,
  },
  tableRowOdd: {
    backgroundColor: COLORS.grey_light,
  },

  // Case Studies
  caseStudiesHero: {
    padding: '60px 20px',
    backgroundColor: `linear-gradient(135deg, ${COLORS.wine} 0%, ${COLORS.wine_light} 100%)`,
    color: COLORS.white,
  },
  caseStudiesSection: {
    padding: '80px 20px',
  },
  caseStudiesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '32px',
    marginTop: '48px',
  },
  caseStudyCard: {
    padding: '32px',
    border: `1px solid ${COLORS.grey_light}`,
    borderRadius: '8px',
    backgroundColor: COLORS.white,
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  caseStudyHeader: {
    marginBottom: '24px',
    borderBottom: `2px solid ${COLORS.grey_light}`,
    paddingBottom: '16px',
  },
  caseStudyCompany: {
    fontSize: '20px',
    fontWeight: '700',
    color: COLORS.wine,
    margin: '0 0 8px 0',
  },
  caseStudyIndustry: {
    display: 'inline-block',
    backgroundColor: COLORS.grey_light,
    color: COLORS.grey_dark,
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
  },
  caseStudySection: {
    marginBottom: '20px',
  },
  caseStudyLabel: {
    fontSize: '14px',
    fontWeight: '700',
    color: COLORS.wine,
    marginBottom: '8px',
  },
  caseStudyText: {
    fontSize: '14px',
    color: COLORS.grey_text,
    margin: 0,
  },
  caseStudyResults: {
    marginTop: '24px',
    paddingTop: '24px',
    borderTop: `1px solid ${COLORS.grey_light}`,
  },
  resultsList: {
    listStyle: 'none',
    padding: 0,
    margin: '12px 0 20px 0',
  },
  resultItem: {
    fontSize: '14px',
    color: COLORS.grey_dark,
    marginBottom: '8px',
    paddingLeft: '20px',
    position: 'relative',
  },
  metricBox: {
    backgroundColor: COLORS.grey_light,
    padding: '12px 16px',
    borderRadius: '4px',
    textAlign: 'center',
  },
  metric: {
    fontSize: '16px',
    fontWeight: '700',
    color: COLORS.wine,
  },

  // Contact Page
  contactHero: {
    padding: '60px 20px',
    backgroundColor: `linear-gradient(135deg, ${COLORS.wine} 0%, ${COLORS.wine_light} 100%)`,
    color: COLORS.white,
  },
  contactSection: {
    padding: '80px 20px',
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '64px',
    marginTop: '48px',
  },
  contactForm: {
    backgroundColor: COLORS.white,
  },
  formTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: COLORS.wine,
    marginBottom: '32px',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '8px',
    color: COLORS.grey_dark,
  },
  input: {
    width: '100%',
    padding: '12px',
    border: `1px solid ${COLORS.grey_light}`,
    borderRadius: '4px',
    fontSize: '14px',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s',
  },
  successMessage: {
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '12px 16px',
    borderRadius: '4px',
    marginBottom: '24px',
    fontSize: '14px',
    fontWeight: '600',
  },
  contactInfo: {
    backgroundColor: COLORS.grey_light,
    padding: '32px',
    borderRadius: '8px',
  },
  infoBlock: {
    marginBottom: '32px',
  },
  infoTitle: {
    fontSize: '14px',
    fontWeight: '700',
    color: COLORS.wine,
    marginBottom: '8px',
  },
  link: {
    color: COLORS.wine,
    textDecoration: 'none',
    fontWeight: '600',
  },

  // Footer
  footer: {
    backgroundColor: COLORS.grey_dark,
    color: COLORS.white,
    padding: '60px 20px 20px',
    marginTop: '80px',
  },
  footerGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '40px',
    marginBottom: '40px',
  },
  footerSection: {
    textAlign: 'left',
  },
  footerTitle: {
    fontSize: '16px',
    fontWeight: '700',
    marginBottom: '16px',
  },
  footerText: {
    fontSize: '14px',
    opacity: '0.8',
    margin: 0,
  },
  footerLinks: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  footerLink: {
    color: COLORS.white,
    textDecoration: 'none',
    fontSize: '14px',
    opacity: '0.8',
    transition: 'opacity 0.3s',
    display: 'block',
    marginBottom: '8px',
  },
  footerDivider: {
    borderTop: `1px solid rgba(255,255,255,0.1)`,
    margin: '40px 0',
  },
  footerBottom: {
    textAlign: 'center',
  },
  footerCopy: {
    fontSize: '12px',
    opacity: '0.6',
  },
};
