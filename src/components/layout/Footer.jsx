import { Link } from 'react-router-dom';
import { navLinks, socialLinks, contactInfo } from '../../utils/data';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5">
      {/* Gradient top line */}
      <div className="cosmic-separator" />

      {/* Newsletter Section */}
      <div className="section-container py-16 md:py-20">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-16">
          <div>
            <h3 className="font-display text-heading-md text-white mb-2">
              Stay in Orbit
            </h3>
            <p className="text-white/50 text-body-md max-w-md">
              Subscribe to our cosmic transmissions. Insights on design, technology, and the future of digital experiences.
            </p>
          </div>
          <div className="flex w-full lg:w-auto gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="input-cosmic flex-1 lg:w-72"
            />
            <button className="btn-primary px-6 py-3 text-sm whitespace-nowrap">
              <span>Subscribe</span>
            </button>
          </div>
        </div>

        <div className="cosmic-separator mb-12" />

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-display text-2xl font-bold text-white">
              VISHNOVA
            </Link>
            <p className="text-white/40 text-body-sm mt-4 max-w-xs">
              Crafting Digital Universes That Captivate. We architect premium web experiences that push boundaries.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-label text-label-sm uppercase tracking-widest text-white/30 mb-4">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/50 hover:text-white text-body-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-label text-label-sm uppercase tracking-widest text-white/30 mb-4">
              Connect
            </h4>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/50 hover:text-white text-body-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-label text-label-sm uppercase tracking-widest text-white/30 mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-body-sm">
              <a
                href={`mailto:${contactInfo.email}`}
                className="block text-white/50 hover:text-cyan transition-colors duration-300"
              >
                {contactInfo.email}
              </a>
              <p className="text-white/50">{contactInfo.location}</p>
            </div>
          </div>
        </div>

        <div className="cosmic-separator mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-label-sm font-label uppercase tracking-widest">
            © {currentYear} Vishnova Studios. Crafting Digital Universes.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/30 hover:text-white/60 text-body-sm transition-colors">
              Privacy
            </a>
            <a href="#" className="text-white/30 hover:text-white/60 text-body-sm transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
