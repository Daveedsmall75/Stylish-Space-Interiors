
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

// SAMPLE PROJECTS
// We will replace these with the client's real projects later.

const projects = [
  {
    id: 1,
    title: 'Cafe One Calabar',
    category: 'Commercial Interior Design',
    location: 'Calabar, Nigeria',
    year: '2025',
    description:
      'This project was about creating a welcoming and beautiful cafe where comfort and functionality come together. We used thoughtful lighting, warm finishes and carefully selected furniture to create an inviting atmosphere.',
    images: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200',
      'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1200',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200',
      'https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=1200',
    ],
  },
  {
    id: 2,
    title: 'Modern Living Room Redesign',
    category: 'Residential Interior Design',
    location: 'Nigeria',
    year: '2025',
    description:
      'A complete living room transformation combining contemporary furniture, elegant textures and a balanced colour palette to create a comfortable and sophisticated home.',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
    ],
  },
  {
    id: 3,
    title: 'Contemporary Home Design',
    category: 'Residential Interior Design',
    location: 'Nigeria',
    year: '2025',
    description:
      'A contemporary home design focused on simplicity, natural light and beautiful details. Every element was selected to create a harmonious and functional living environment.',
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200',
    ],
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  // Automatically change the main photograph every 5 seconds.
  useEffect(() => {
    if (!selectedProject || selectedProject.images.length < 2) {
      return;
    }

    const slideshow = setInterval(() => {
      setActiveImage((currentImage) =>
        (currentImage + 1) % selectedProject.images.length
      );
    }, 5000);

    return () => clearInterval(slideshow);
  }, [selectedProject]);

  // Allow visitors to close the project window with the Escape key.
  useEffect(() => {
    if (!selectedProject) return;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => window.removeEventListener('keydown', handleEscape);
  }, [selectedProject]);

  const openProject = (project) => {
    setSelectedProject(project);
    setActiveImage(0);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setActiveImage(0);
  };

  const showPreviousImage = () => {
    setActiveImage((currentImage) =>
      (currentImage - 1 + selectedProject.images.length) %
      selectedProject.images.length
    );
  };

  const showNextImage = () => {
    setActiveImage((currentImage) =>
      (currentImage + 1) % selectedProject.images.length
    );
  };

  return (
    <div className="projects-page">

      {/* NAVIGATION */}
      <Navbar />

      {/* PROJECT INTRODUCTION */}
      <section className="projects-intro">
        <span className="section-label">OUR PORTFOLIO</span>

        <h1>Spaces We've Created</h1>

        <p>
          Explore a collection of spaces thoughtfully designed
          to inspire comfort, beauty and everyday living.
        </p>
      </section>

      {/* PROJECT CARDS */}
      <section className="all-projects">
        <div className="all-projects-grid">
        {projects.map((project, index) => (
  <article className="portfolio-card" key={project.id}>

    <div className="portfolio-card-image">
      <img
        src={project.images[0]}
        alt={project.title}
      />

      <div className="portfolio-hover-overlay">
        <button
          className="view-project-button"
          onClick={() => openProject(project)}
        >
          View Project <ArrowUpRight size={18} />
        </button>
      </div>

      <span className="portfolio-number">
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>

    <div className="portfolio-card-content">
      <span className="portfolio-category">
        {project.category}
      </span>

      <h2>{project.title}</h2>

      <p>{project.description}</p>
    </div>

  </article>
))}
        </div>
      </section>

      {/* PROJECT DETAILS MODAL */}
      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={closeProject}
        >
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={closeProject}
              aria-label="Close project details"
            >
              <X size={23} />
            </button>

            {/* LEFT: PROJECT PHOTOS */}
            <div className="modal-gallery">
              <div className="modal-main-image">
                <img
                  src={selectedProject.images[activeImage]}
                  alt={`${selectedProject.title} photograph ${activeImage + 1}`}
                />

                {selectedProject.images.length > 1 && (
                  <>
                    <button
                      className="gallery-arrow gallery-previous"
                      onClick={showPreviousImage}
                      aria-label="Previous photograph"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    <button
                      className="gallery-arrow gallery-next"
                      onClick={showNextImage}
                      aria-label="Next photograph"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}
              </div>

              <div className="modal-thumbnails">
                {selectedProject.images.map((image, index) => (
                  <button
                    key={image}
                    className={
                      activeImage === index
                        ? 'thumbnail active'
                        : 'thumbnail'
                    }
                    onClick={() => setActiveImage(index)}
                    aria-label={`View photograph ${index + 1}`}
                  >
                    <img src={image} alt="" />
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT: PROJECT INFORMATION */}
            <div className="modal-project-info">
              <span className="section-label">PROJECT DETAILS</span>

              <h2>{selectedProject.title}</h2>

              <div className="project-meta">
                <div>
                  <span>Category</span>
                  <strong>{selectedProject.category}</strong>
                </div>

                <div>
                  <span>Location</span>
                  <strong>{selectedProject.location}</strong>
                </div>

                <div>
                  <span>Year</span>
                  <strong>{selectedProject.year}</strong>
                </div>
              </div>

              <div className="project-description">
                <h3>Project Description</h3>
                <p>{selectedProject.description}</p>
              </div>

              <Link
                to="/#contact"
                className="request-design-button"
                onClick={closeProject}
              >
                Request Similar Design <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default Projects;
