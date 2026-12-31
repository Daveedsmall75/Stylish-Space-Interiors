import { useState } from 'react';
import emailjs from '@emailjs/browser';

import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
} from 'lucide-react';

import {
  SiInstagram,
  SiTiktok,
  SiYoutube,
} from 'react-icons/si';

import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [notice, setNotice] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setNotice('');
    setIsSending(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          subject: formData.subject,
          message: formData.message,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setNotice(
        'Thank you! Your enquiry has been sent successfully. We will get back to you soon.'
      );

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });

    } catch (error) {
      console.error('EmailJS Error:', error);

      setNotice(
        'Sorry, your enquiry could not be sent. Please try again or contact us on WhatsApp.'
      );

    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="contact-page">

        {/* CONTACT INTRODUCTION */}
        <section className="contact-header">
          <span className="section-label">
            WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h1>Let's Create Something Beautiful Together.</h1>

          <p>
            Whether you are planning a new interior,
            looking for beautiful artwork or need help
            transforming your space, we would love to
            hear from you.
          </p>
        </section>

        {/* CONTACT CONTENT */}
        <section className="contact-main">

          {/* CONTACT INFORMATION */}
          <div className="contact-information">
            <span className="section-label">GET IN TOUCH</span>

            <h2>Let's Start a Conversation</h2>

            <p className="contact-description">
              Tell us about your ideas, your space and
              what you have in mind. Our team would be
              happy to discuss how we can help.
            </p>

            <div className="contact-details">

              <div className="contact-detail">
                <div className="contact-icon">
                  <Mail size={21} />
                </div>

                <div>
                  <h3>Email Us</h3>
                  <p>stylishspaceinteriors@gmail.com</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">
                  <Phone size={21} />
                </div>

                <div>
                  <h3>Call or WhatsApp</h3>
                  <p>+234 708 541 2619</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">
                  <MapPin size={21} />
                </div>

                <div>
                  <h3>Our Location</h3>
                  <p>Lagos Nigeria</p>
                </div>
              </div>

            </div>

            <a
              href="https://wa.me/2347085412619?text=Hello%20Stylish%20Space%20Interiors%2C%20I%20would%20like%20to%20make%20an%20enquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="contact-whatsapp"
            >
              <MessageCircle size={19} />
              Chat With Us on WhatsApp
              <ArrowUpRight size={17} />
            </a>

            {/* SOCIAL MEDIA */}
            <div className="contact-social">
              <h3>Connect With Us</h3>

              <div className="contact-socials">

                <a
                  href="https://www.instagram.com/stylishspace.interiors/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <SiInstagram />
                </a>

                <a
                  href="https://www.tiktok.com/@stylishspaceinteriors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  title="TikTok"
                >
                  <SiTiktok />
                </a>

                <a
                  href="https://www.youtube.com/@stylishspaceinteriors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <SiYoutube />
                </a>

              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="contact-form-container">
            <span className="section-label">SEND AN ENQUIRY</span>

            <h2>Tell Us About Your Project</h2>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="contact-form-row">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>

                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>

                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select an enquiry</option>
                    <option value="Interior Design">
                      Interior Design
                    </option>
                    <option value="Artwork">Artwork</option>
                    <option value="Furniture and Decor">
                      Furniture & Decor
                    </option>
                    <option value="General Enquiry">
                      General Enquiry
                    </option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>

                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Tell us a little about what you have in mind..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-submit"
                disabled={isSending}
              >
                {isSending ? 'Sending...' : 'Send Your Enquiry'}

                {!isSending && <ArrowUpRight size={18} />}
              </button>

              {notice && (
                <p
                  className="contact-notice"
                  role="status"
                  aria-live="polite"
                >
                  {notice}
                </p>
              )}

            </form>
          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}

export default Contact;