
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';

import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

const furnitureItems = [
  {
    id: 1,
    title: 'Modern Accent Chair',
    category: 'Living Room Furniture',
    image:
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900',
  },
  {
    id: 2,
    title: 'Elegant Living Space',
    category: 'Interior Decor',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900',
  },
  {
    id: 3,
    title: 'Contemporary Sofa',
    category: 'Living Room Furniture',
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900',
  },
  {
    id: 4,
    title: 'Minimalist Dining Space',
    category: 'Dining Furniture',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900',
  },
  {
    id: 5,
    title: 'Statement Interior',
    category: 'Home Decor',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900',
  },
  {
    id: 6,
    title: 'Elegant Home Details',
    category: 'Decorative Pieces',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900',
  },
];

function Furniture() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <Navbar />

      <main className="furniture-page">

        {/* PAGE INTRODUCTION */}
        <section className="collection-page furniture-page-header">
          <span className="section-label">THE FINISHING TOUCH</span>

          <h1>Furniture & Decor</h1>

          <p>
            Explore our collection of carefully selected
            furniture and decorative pieces, thoughtfully
            chosen to bring comfort, elegance and personality
            into every space.
          </p>
        </section>

        {/* FURNITURE GALLERY */}
        <section className="furniture-collection">
          <div className="furniture-gallery-heading">
            <div>
              <span className="section-label">OUR SELECTION</span>
              <h2>Designed for Beautiful Living</h2>
            </div>

            <p>
              Discover pieces that combine functionality,
              timeless style and thoughtful design.
            </p>
          </div>

          <div className="furniture-grid">
            {furnitureItems.map((item) => (
              <article className="furniture-card" key={item.id}>
                <button
                  className="furniture-image"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`View ${item.title}`}
                >
                  <img src={item.image} alt={item.title} />

                  <span className="furniture-view">
                    View Item <ArrowUpRight size={17} />
                  </span>
                </button>

                <div className="furniture-card-info">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.category}</p>
                  </div>

                  <ArrowUpRight size={20} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ENQUIRY SECTION */}
        <section className="furniture-contact">
          <span className="section-label">LET'S CREATE SOMETHING BEAUTIFUL</span>

          <h2>Find the Perfect Finishing Touch</h2>

          <p>
            Have something special in mind? Get in touch
            with us and let's discuss how we can bring
            your interior vision to life.
          </p>

          <Link to="/contact" className="btn-primary">
            Make an Enquiry <ArrowUpRight size={18} />
          </Link>
        </section>

        {/* ITEM PREVIEW MODAL */}
        {selectedItem && (
          <div
            className="furniture-modal"
            onClick={() => setSelectedItem(null)}
          >
            <button
              className="furniture-modal-close"
              onClick={() => setSelectedItem(null)}
              aria-label="Close furniture preview"
            >
              <X size={25} />
            </button>

            <div
              className="furniture-modal-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
              />

              <div className="furniture-modal-info">
                <span className="section-label">
                  {selectedItem.category}
                </span>

                <h2>{selectedItem.title}</h2>

                <p>
                  Interested in this piece? Contact us
                  to discuss your preferences and enquiries.
                </p>

                <Link to="/contact" className="btn-primary">
                  Make an Enquiry <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        )}

      </main>

      <Footer />
    </>
  );
}

export default Furniture;
