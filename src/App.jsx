
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

function App() {

  const heroImages = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2000',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000',
  'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=2000',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=2000',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=2000',
];

const [currentHero, setCurrentHero] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentHero((previous) => (previous + 1) % heroImages.length);
  }, 5000);

  return () => clearInterval(interval);
}, []);

  const services = [
  {
    number: '01',
    title: 'Interior Design',
    description: 'Thoughtfully designed interiors that reflect your personality and lifestyle.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900',
    link: '/projects',
  },
  {
    number: '02',
    title: 'Artwork',
    description: 'Beautiful art pieces that bring character and expression into your space.',
    image: '/abstract-harmony-homepage.PNG',
    link: '/artwork',
  },
  {
    number: '03',
    title: 'Furniture & Decor',
    description: 'Carefully selected furniture and accessories to complete your interior.',
    image: '/ourservice-furniture-homepage.jpg',
    link: '/furniture',
  },
];



  return (
    <>
      <Navbar />

      <div className="website">

        {/* HERO */}
        <section className="hero" id="home">
          {heroImages.map((image, index) => (
  <div
    key={index}
    className={`hero-background ${
      currentHero === index ? 'active' : ''
    }`}
    style={{ backgroundImage: `url(${image})` }}
  />
))}

<div className="hero-overlay"></div>

          <div className="hero-content">
            <span className="eyebrow">
              STYLISH SPACE INTERIORS LTD.
            </span>

            <h1>
              Every space has potential.
              <br />
              <span>We know how to bring it to life.</span>
            </h1>

            <p>
              We work with you to understand what your space needs, develop the right design and bring the different element together, from interiors, furnitures, to the finishing details.
            </p>

            <div className="hero-buttons">
              <a href="#services" className="primary-button">
  Explore Our Services
  <ArrowRight size={18} />
</a>

              <Link to="/contact" className="hero-secondary-button">
                Book a Consultation
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <div className="hero-bottom">
            <span>DESIGN THAT SPEAKS YOUR STYLE</span>
            <span>LUXURY · CREATIVITY · ELEGANCE</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro-section" id="about">
          <div className="section-label">
            ABOUT OUR STUDIO
          </div>

          <div className="intro-content">
            <h2>
              Where beautiful design meets
              <span> everyday living.</span>
            </h2>

            <div>
              <p>
                At Stylish Space Interiors, we believe every space has a story
                worth telling. We bring creativity, elegance and functionality
                together to create interiors that feel uniquely yours.
              </p>

              <a href="#services" className="text-link">
                Discover Our Approach <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
<section className="services-section" id="services">

  <div className="section-heading">
    <div>
      <span className="section-label">WHAT WE DO</span>
      <h2>Our Services</h2>
    </div>

    <p>
      From the first idea to the finishing touches,
      we bring your vision to life.
    </p>
  </div>

  <div className="services-grid">
  {services.map((service) => (
    <Link
      to={service.link}
      className="service-card"
      key={service.number}
    >
      <div className="service-image">
        <img src={service.image} alt={service.title} />

        <span className="service-image-cta">
          Explore Service
          <ArrowUpRight size={16} />
        </span>
      </div>

      <div className="service-info">
        <span>{service.number}</span>

        <h3>{service.title}</h3>

        <p>{service.description}</p>

        <span className="service-arrow-button">
          <ArrowUpRight size={20} />
        </span>
      </div>
    </Link>
  ))}
</div>
</section>

        

        {/* CONTACT */}
        
{/* CONTACT */}
<section className="contact-section" id="contact">
  <span className="section-label">
    LET'S CREATE SOMETHING BEAUTIFUL
  </span>

  <h2>Your Space. Your Story. Our Creativity.</h2>

  <p>
    Have a project in mind? We'd love to hear about it.
    Let's bring your vision to life.
  </p>

  <div className="contact-buttons">
    <Link to="/contact" className="contact-button">
      Book a Consultation <ArrowUpRight size={18} />
    </Link>

    <a
      href="https://wa.me/2347085412619?text=Hello%20Stylish%20Space%20Interiors%2C%20I%20would%20like%20to%20make%20an%20enquiry."
      target="_blank"
      rel="noopener noreferrer"
      className="contact-whatsapp-button"
    >
      Chat on WhatsApp <ArrowUpRight size={18} />
    </a>
  </div>
</section>


      </div>

      <Footer />
    </>
  );
}

export default App;
