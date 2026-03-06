import React from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Star,
  Microscope,
  HeartHandshake,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Activity,
  Smile,
  Zap,
  CheckCircle2,
  Users
} from 'lucide-react';

const Navbar = () => (
  <nav className="navbar">
    <div className="container flex justify-between items-center">
      <div className="logo">
        <div className="icon-container">
          <Smile size={24} />
        </div>
        <span>Subham Dental</span>
      </div>
      <ul className="nav-links">
        <li><a href="#services">Services</a></li>
        <li><a href="#about">Dr. Rhuthesh</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href="#contact" className="btn btn-primary" style={{ display: 'none' }}>
        Book Appointment
      </a>
      <a href="#contact" className="btn btn-primary">
        <Phone size={18} /> Call Now
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="hero">
    <div className="container hero-content">
      <div className="hero-text">
        <div className="badge badge-yellow" style={{ marginBottom: '1.5rem' }}>
          <Star size={14} fill="currentColor" /> 5.0 Rated Clinic in Peerkankaranai
        </div>
        <h1>
          Modern Dental Care <br />
          Built on <span>Comfort & Trust</span>
        </h1>
        <p>
          Experience professional, hygienic, and personalized dental treatments. From routine check-ups to advanced laser dentistry, we guide you clearly every step of the way.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary">
            Book Appointment <ArrowRight size={18} />
          </a>
          <a href="#services" className="btn btn-outline">
            Explore Services
          </a>
        </div>

        <div className="trust-metrics">
          <div className="rating-box">
            <span className="rating-score">5.0</span>
            <div>
              <div className="stars">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <span className="rating-text">Over 60+ Patient Reviews</span>
            </div>
          </div>
          <div className="trust-features">
            <div className="trust-feature">
              <div className="icon"><HeartHandshake size={16} /></div>
              <span>Friendly Staff</span>
            </div>
            <div className="trust-feature">
              <div className="icon"><Sparkles size={16} /></div>
              <span>Hygienic</span>
            </div>
            <div className="trust-feature">
              <div className="icon"><ShieldCheck size={16} /></div>
              <span>Clear Guidance</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-image-container">
        <div className="hero-image-blob">
          {/* For the hero image, I'll use a placeholder URL from Unsplash reflecting a clean modern dental environment */}
          <img
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="Modern Dental Clinic Room"
          />
        </div>

        <div className="floating-badge top-left">
          <div className="icon"><Microscope size={24} /></div>
          <div>
            <strong>Modern Equipments</strong>
            <span>Advanced Technology</span>
          </div>
        </div>

        <div className="floating-badge bottom-right">
          <div className="icon"><Users size={24} /></div>
          <div>
            <strong>Inclusive Care</strong>
            <span>For all ages & LGBTQ+ friendly</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      title: "Root Canal Treatment (RCT)",
      desc: "Painless, precise root canal procedures to save infected teeth, using advanced rotary instruments for patient comfort.",
      icon: <Activity size={32} />
    },
    {
      title: "Braces & Orthodontics",
      desc: "Align your smile with modern braces and aligners tailored to children, teens, and adults.",
      icon: <Smile size={32} />
    },
    {
      title: "Laser Dentistry",
      desc: "Advanced laser treatments for precise, minimally invasive procedures with faster healing and less discomfort.",
      icon: <Zap size={32} />
    },
    {
      title: "Oral & Maxillofacial",
      desc: "Specialized surgical procedures for complex dental issues, extractions, and facial trauma recovery.",
      icon: <ShieldCheck size={32} />
    },
    {
      title: "General Dentistry",
      desc: "Routine dental care including professional cleaning, fillings, checkups, and preventive treatments.",
      icon: <HeartHandshake size={32} />
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-title">
          <span className="badge badge-blue" style={{ marginBottom: '1rem' }}>Our Treatments</span>
          <h2>Comprehensive Dental Care</h2>
          <p>We organize our services clearly so you know exactly what to expect. Every treatment comes with complete guidance and a personalized approach.</p>
        </div>

        <div className="services-grid">
          {services.map((srv, idx) => (
            <div className="service-card" key={idx}>
              <div className="service-icon-wrapper">
                {srv.icon}
              </div>
              <h3>{srv.title}</h3>
              <p>{srv.desc}</p>
              <a href="#contact" className="service-link">
                Learn more <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutDoctor = () => (
  <section id="about" className="about-section">
    <div className="container about-grid">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          alt="Professional Doctor Portrait"
        />
      </div>
      <div className="about-content">
        <span className="badge badge-outline" style={{ marginBottom: '1rem', color: 'var(--brand-red)' }}>Expert Care</span>
        <h2>Meet Dr. Rhuthesh</h2>
        <div className="qualification">Chief Dental Surgeon</div>
        <p>
          Patients consistently describe Dr. Rhuthesh as highly professional, knowledgeable, patient, and attentive during treatments.
          His approach is simple: listen to the patient, explain the diagnosis clearly, and provide treatments with the utmost care and precision.
        </p>
        <p>
          Whether it's a routine check-up for your family or a complex maxillofacial procedure, you are in safe, experienced hands.
        </p>

        <div className="dr-features">
          <div className="dr-feature">
            <CheckCircle2 size={20} className="icon" /> Attentive & Patient
          </div>
          <div className="dr-feature">
            <CheckCircle2 size={20} className="icon" /> Clear Explanations
          </div>
          <div className="dr-feature">
            <CheckCircle2 size={20} className="icon" /> Painless Techniques
          </div>
          <div className="dr-feature">
            <CheckCircle2 size={20} className="icon" /> Compassionate Nature
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="contact-section">
    <div className="container">
      <div className="section-title">
        <h2>Visit Subham Dental Clinic</h2>
        <p>Ready for a brighter, healthier smile? Reach out to us to schedule your next visit.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Contact Details</h3>

          <div className="info-item">
            <div className="icon">
              <MapPin size={24} />
            </div>
            <div>
              <h4>Location</h4>
              <p>KK Nagar Old GST Road, Ayappan Koil St,<br />Opp. Nagthamman Koil,<br />Peerkankaranai, Chennai - 600063</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon">
              <Phone size={24} />
            </div>
            <div>
              <h4>Phone</h4>
              <p>+91 94875 93170<br /><span style={{ fontSize: '0.875rem', opacity: 0.8 }}>Available during clinic hours</span></p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon">
              <Clock size={24} />
            </div>
            <div>
              <h4>Operating Hours</h4>
              <p>Mon - Sat: 9:30 AM - 1:00 PM <br /> & 4:30 PM - 9:00 PM<br />Sun: Open upon appointment</p>
            </div>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <button className="btn btn-outline" style={{ width: '100%', borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
              <Phone size={18} style={{ marginRight: '8px' }} /> Call +91 94875 93170
            </button>
          </div>
        </div>

        <div className="contact-map">
          {/* Embedding a typical Google Map iframe. Given the address, searching for Peerkankaranai Chennai */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.583321550519!2d80.0984183152697!3d12.909569990898517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525f778c1ee17b%3A0xe5a3caca4b581e60!2sPeerkankaranai%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Clinic Location Map"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="logo">
            <Smile size={24} className="icon" /> Subham Dental
          </div>
          <p>
            Providing expert, personalized, and modern dental care for the community in Peerkankaranai, Chennai.
            A highly rated clinic prioritizing comfort and hygiene.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#services">Our Treatments</a></li>
            <li><a href="#about">Dr. Rhuthesh</a></li>
            <li><a href="#">Patient Reviews</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Root Canal Treatment</a></li>
            <li><a href="#services">Braces & Aligners</a></li>
            <li><a href="#services">Laser Dentistry</a></li>
            <li><a href="#services">General Checkups</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Subham Dental Clinic. All Rights Reserved.</p>
        <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <HeartHandshake size={16} /> LGBTQ+ Friendly Environment
        </p>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Services />
      <AboutDoctor />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
