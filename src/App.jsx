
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
    },
    {
      number: '02',
      title: 'Artwork',
      description: 'Beautiful art pieces that bring character and expression into your space.',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900',
    },
    {
      number: '03',
      title: 'Furniture & Decor',
      description: 'Carefully selected furniture and accessories to complete your interior.',
      image: 'https://images.unsplash.com/photo-1538688423619-a81d3f23454b?w=900',
    },
  ];

  const projects = [
    {
      title: 'Modern Living Room',
      category: 'Residential Interior',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000',
    },
    {
      title: 'Contemporary Elegance',
      category: 'Luxury Interior',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000',
    },
    {
      title: 'Minimalist Living',
      category: 'Interior Styling',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000',
    },
    {
      title: 'Modern Comfort',
      category: 'Furniture & Decor',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000',
    },
  ];

  const artworks = [
    {
      title: 'Floral Expressions',
      category: 'Classic Artwork',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900',
    },
    {
      title: 'Modern Abstract',
      category: 'Contemporary Art',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900',
    },
    {
      title: 'Artistic Details',
      category: 'Decorative Artwork',
      image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=900',
    },
    {
      title: 'Creative Expression',
      category: 'Modern Collection',
      image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=900',
    },
  ];

  const furnitureItems = [
    {
      title: 'Contemporary Living',
      category: 'Modern Furniture',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900',
    },
    {
      title: 'Elegant Details',
      category: 'Furniture & Decor',
      image: 'https://images.unsplash.com/photo-1538688423619-a81d3f23454b?w=900',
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
              Elevating Spaces.
              <br />
              <span>Enriching Lives.</span>
            </h1>

            <p>
              We create beautiful, functional and timeless interiors
              that reflect your personality, inspire everyday living
              and make every space feel special.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore Our Projects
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
              <article className="service-card" key={service.number}>
                <div className="service-image">
                  <img src={service.image} alt={service.title} />
                </div>

                <div className="service-info">
                  <span>{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <Link
                    to="/contact"
                    aria-label={`Enquire about ${service.title}`}
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects-section" id="projects">
          <div className="section-heading">
            <div>
              <span className="section-label">OUR PORTFOLIO</span>
              <h2>Spaces We've Created</h2>
            </div>

            <p>
              A collection of spaces thoughtfully designed
              to inspire comfort, beauty and everyday living.
            </p>
          </div>

          <div className="portfolio-grid">
            {projects.map((project, index) => (
              <article className="portfolio-card" key={project.title}>
                <div className="portfolio-image">
                  <img src={project.image} alt={project.title} />

                  <div className="portfolio-overlay">
                    <span>0{index + 1}</span>
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>

                    <Link to="/projects" className="portfolio-view-link">
                      View Project <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="portfolio-bottom">
            <p>Every space tells a story. Let's create yours.</p>

            <Link to="/projects" className="text-link">
              Explore All Projects <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        {/* ARTWORK COLLECTION PREVIEW */}
        <section className="home-collection-section" id="artwork">
          <div className="section-heading">
            <div>
              <span className="section-label">ART WITH PERSONALITY</span>
              <h2>Art That Tells a Story</h2>
            </div>

            <p>
              Discover beautiful artwork selected to bring
              colour, character and creativity into your space.
            </p>
          </div>

          <div className="home-collection-grid">
            {artworks.slice(0, 2).map((artwork) => (
              <article className="home-collection-card" key={artwork.title}>
                <Link to="/artwork" className="home-collection-image">
                  <img src={artwork.image} alt={artwork.title} />

                  <span className="home-collection-view">
                    View Artwork <ArrowUpRight size={18} />
                  </span>
                </Link>

                <div className="home-collection-info">
                  <h3>{artwork.title}</h3>
                  <p>{artwork.category}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="home-collection-bottom">
            <Link to="/artwork" className="text-link">
              Explore All Artwork <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        {/* FURNITURE & DECOR PREVIEW */}
        <section className="home-collection-section" id="furniture-and-decor">
          <div className="section-heading">
            <div>
              <span className="section-label">THE FINISHING TOUCH</span>
              <h2>Furniture & Decor</h2>
            </div>

            <p>
              Carefully selected furniture and decorative pieces
              that bring comfort, sophistication and character.
            </p>
          </div>

          <div className="home-collection-grid">
            {furnitureItems.map((item) => (
              <article className="home-collection-card" key={item.title}>
                <Link to="/furniture" className="home-collection-image">
                  <img src={item.image} alt={item.title} />

                  <span className="home-collection-view">
                    View Item <ArrowUpRight size={18} />
                  </span>
                </Link>

                <div className="home-collection-info">
                  <h3>{item.title}</h3>
                  <p>{item.category}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="home-collection-bottom">
            <Link to="/furniture" className="text-link">
              Explore All Furniture <ArrowRight size={17} />
            </Link>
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
