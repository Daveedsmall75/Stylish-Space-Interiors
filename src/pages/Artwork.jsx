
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
    image: 'artwork1.PNG',
    description: 'A little celebration of style, character and the joy of being together. Inspired by playful encounters, bold personalities and the beauty of life’s unexpected moments. A scene where art, fashion and imagination meet.',
  },
  {
    id: 2,
    title: 'Azora',
    category: 'Contemporary Art',
    image: 'azora.PNG',
    description: 'A little world of colour, fun and endless possibilities. Where being unusual is part of the charm, nothing is ever too much, and there’s always room for a little more. Take a little trip into AZORA.',
  },
  {
    id: 3,
    title: 'Eccentric',
    category: 'Abstract Art',
    image: 'eccentric.PNG',
    description: 'Why should everything be ordinary? Eccentric celebrates the unusual, the unexpected and the beauty of being different. Because not everything has to make sense to be beautiful, and not everything has to appeal to everyone.',
  },
  {
    id: 4,
    title: 'Goldmine',
    category: 'Mixed Media Art',
    image: 'goldmine.PNG',
    description: 'Inspired by the journey of life, GOLDMINE explores the contrast between the roughness of our experiences and the beauty that can emerge from them. Dark, rugged textures meet flowing gold and touches of ocean blue, symbolising hope, dreams and the things that keep us going. Every detail comes together to tell a story of finding beauty in unexpected places.',
  },
  {
    id: 5,
    title: 'Driftline',
    category: 'Real Sea Sand and Sea Shell',
    image: 'driftline.PNG',
    description: 'A little piece of the ocean brought to life on canvas, inspired by the movement of wave, the beauty of the sea and the details nature leave behind.',
  },
  {
    id: 6,
    title: 'Terra Rouge',
    category: 'Mixed Media Art',
    image: 'terra-rouge.PNG',
    description: 'TERRA ROUGE is a little piece of the earth brought to life through art. Made with real red sand and layers of rich texture, this piece celebrates the raw beauty of nature. Bold, warm and full of character, it’s designed to bring depth and make a statement in any space.',
  },
  {
    id: 7,
    title: 'Noyau',
    category: 'Mixed Media Art',
    image: 'Noya.PNG',
    description: 'NOYAU is where nature meets sculpture. Inspired by the raw beauty of natural elements, each piece is shaped through rich textures, organic materials and handcrafted details. A celebration of nature’s imperfections, transformed into timeless sculptural art.',
  },
  {
    id: 8,
    title: 'Atelier',
    category: 'Mixed Media Art',
    image: 'ateliar.PNG',
    description: 'Atelier is a celebration of form, texture and craftmanship with its bold three-dimensional finish, each piece bring depth and character to a space. Avaliable in burgundy, yellow, blue and custom color to suit your style.',
  },
  {
    id: 9,
    title: 'A Happy Place',
    category: 'Textured Art',
    image: 'a-happy-place.PNG',
    description: 'An uplifting textured artwork created to bring warmth, joy and personality into your surroundings. A lovely statement piece for spaces that feel welcoming and inspiring.',
  },
  {
    id: 10,
    title: 'Mosaic',
    category: 'Sculptural Art',
    image: 'mosaic.PNG',
    description: 'Different pieces, different pattern, different personalities, coming together as a whole. MOSAIC celebrate individaulity and the beauty of how seemingly different things can create somethig extraordinary',
  },
  {
    id: 11,
    title: 'The Beautiful Mess',
    category: 'Textured Art',
    image: 'the-beautiful-mess.PNG',
    description: 'THE BEAUTIFUL MESS celebrates the beauty of imperfection, spontaneity and creative freedom. A playful coming together of colours, textures and forms, reminding us that not everything has to be perfectly arranged to be beautiful. Sometimes, the magic is in the mess.',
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

                <p>{selectedArtwork.description}</p>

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
