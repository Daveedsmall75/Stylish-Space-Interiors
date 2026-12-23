
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';

import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

const artworks = [
  {
    id: 1,
    title: 'Abstract Harmony',
    category: 'Abstract Art',
    image:
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900',
  },
  {
    id: 2,
    title: 'Earth & Form',
    category: 'Contemporary Art',
    image:
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900',
  },
  {
    id: 3,
    title: 'Colour Expression',
    category: 'Modern Art',
    image:
      'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=900',
  },
  {
    id: 4,
    title: 'The Art of Detail',
    category: 'Decorative Art',
    image:
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=900',
  },
  {
    id: 5,
    title: 'Creative Perspectives',
    category: 'Contemporary Art',
    image:
      'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=900',
  },
  {
    id: 6,
    title: 'Beyond Imagination',
    category: 'Abstract Art',
    image:
      'https://images.unsplash.com/photo-1549490349-8643362247b5?w=900',
  },
];

function Artwork() {
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  return (
    <>
      <Navbar />

      <main className="artwork-page">

        {/* PAGE INTRODUCTION */}
        <section className="collection-page artwork-page-header">
          <span className="section-label">ART WITH PERSONALITY</span>

          <h1>Our Artwork Collection</h1>

          <p>
            Discover beautiful artwork selected to bring
            colour, character and creativity into every space.
          </p>
        </section>

        {/* ARTWORK GALLERY */}
        <section className="artwork-collection">
          <div className="artwork-gallery-heading">
            <div>
              <span className="section-label">CURATED FOR YOU</span>
              <h2>Art That Tells a Story</h2>
            </div>

            <p>
              Every piece brings its own character, helping
              transform ordinary spaces into something special.
            </p>
          </div>

          <div className="artwork-grid">
            {artworks.map((artwork) => (
              <article className="artwork-card" key={artwork.id}>
                <button
                  className="artwork-image"
                  onClick={() => setSelectedArtwork(artwork)}
                  aria-label={`View ${artwork.title}`}
                >
                  <img src={artwork.image} alt={artwork.title} />

                  <span className="artwork-view">
                    View Artwork <ArrowUpRight size={17} />
                  </span>
                </button>

                <div className="artwork-card-info">
                  <div>
                    <h3>{artwork.title}</h3>
                    <p>{artwork.category}</p>
                  </div>

                  <ArrowUpRight size={20} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="artwork-contact">
          <span className="section-label">FIND YOUR PERFECT PIECE</span>

          <h2>Looking for Something Special?</h2>

          <p>
            Get in touch with us to discuss artwork that
            complements your space and personal style.
          </p>

          <Link to="/contact" className="btn-primary">
            Enquire About Artwork <ArrowUpRight size={18} />
          </Link>
        </section>

        {/* ARTWORK PREVIEW MODAL */}
        {selectedArtwork && (
          <div
            className="artwork-modal"
            onClick={() => setSelectedArtwork(null)}
          >
            <button
              className="artwork-modal-close"
              onClick={() => setSelectedArtwork(null)}
              aria-label="Close artwork preview"
            >
              <X size={25} />
            </button>

            <div
              className="artwork-modal-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedArtwork.image}
                alt={selectedArtwork.title}
              />

              <div className="artwork-modal-info">
                <span className="section-label">
                  {selectedArtwork.category}
                </span>

                <h2>{selectedArtwork.title}</h2>

                <p>
                  Interested in this artwork? Contact us
                  to learn more.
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

export default Artwork;
