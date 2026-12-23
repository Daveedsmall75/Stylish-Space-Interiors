import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', link: '/#home' },
    { name: 'About', link: '/#about' },
    { name: 'Services', link: '/#services' },
    { name: 'Projects', link: '/projects' },
    { name: 'Artwork', link: '/artwork' },
    { name: 'Furniture & Decor', link: '/furniture' },
    { name: 'Contact', link: '/contact' },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">

      <Link to="/" className="logo" onClick={closeMenu}>
        <img
          src="/logo-transparent.png"
          alt="Stylish Space Interiors"
        />
      </Link>

      <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
{navigation.map((item) => (
  item.link.startsWith('/#') ? (
    <a
      key={item.name}
      href={item.link}
      onClick={closeMenu}
    >
      {item.name}
    </a>
  ) : (
    <Link
      key={item.name}
      to={item.link}
      onClick={closeMenu}
    >
      {item.name}
    </Link>
  )
))}
      </nav>

      <a
        href="https://wa.me/2347085412619?text=Hello%20Stylish%20Space%20Interiors%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="nav-button"
      >
        Let's Talk <ArrowUpRight size={16} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

    </header>
  );
}

export default Navbar;