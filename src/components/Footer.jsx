
    import React from 'react';
    import { Link } from 'react-router-dom';
    import { MountainSnow, Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

    const Footer = () => {
      const currentYear = new Date().getFullYear();

      const footerLinks = [
        { title: 'Explore', links: [
          { label: 'Treks', to: '/treks' },
          { label: 'Camping', to: '/events' },
          { label: 'Corporate Tours', to: '/events#corporate' },
          { label: 'Blog', to: '/community' },
        ]},
        { title: 'Company', links: [
          { label: 'About Us', to: '/about' },
          { label: 'Our Team', to: '/about#team' },
          { label: 'Careers', to: '/contact' }, 
          { label: 'Privacy Policy', to: '/privacy' }, 
        ]},
      ];

      const socialLinks = [
        { icon: <Facebook size={20} />, href: '#', label: 'Facebook' },
        { icon: <Instagram size={20} />, href: '#', label: 'Instagram' },
        { icon: <Twitter size={20} />, href: '#', label: 'Twitter' },
        { icon: <Youtube size={20} />, href: '#', label: 'YouTube' },
      ];

      return (
        <footer className="bg-secondary text-secondary-foreground py-12 ">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              {/* Column 1: Brand & Mission */}
              <div className="space-y-4">
                <Link to="/" className="flex items-center space-x-2 text-2xl font-bold font-heading text-accent-yellow">
                  <MountainSnow size={32} />
                  <span>Gadvede Trekkers</span>
                </Link>
                <p className="text-sm text-secondary-foreground/80">
                  Where every trail leads to a story. Join us for unforgettable adventures from Pune & Mumbai.
                </p>
                <div className="flex space-x-3">
                  {socialLinks.map(social => (
                    <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="p-2 bg-primary/20 text-accent-yellow rounded-full hover:bg-accent-yellow hover:text-black transition-colors">
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Columns 2 & 3: Links */}
              {footerLinks.map(section => (
                <div key={section.title}>
                  <p className="font-heading text-lg font-semibold text-white mb-4">{section.title}</p>
                  <ul className="space-y-2">
                    {section.links.map(link => (
                      <li key={link.label}>
                        <Link to={link.to} className="text-sm text-secondary-foreground/80 hover:text-accent-yellow transition-colors">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              
              {/* Column 4: Contact Info */}
              <div>
                <p className="font-heading text-lg font-semibold text-white mb-4">Get in Touch</p>
                <ul className="space-y-3 text-sm text-secondary-foreground/80">
                  <li className="flex items-start space-x-2">
                    <MapPin size={18} className="text-accent-yellow mt-0.5 shrink-0" />
                    <span>Pune & Mumbai Operations, Maharashtra, India</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Phone size={18} className="text-accent-yellow shrink-0" />
                    <a href="tel:+910000000000" className="hover:text-accent-yellow transition-colors">+91 (000) 000-0000</a>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Mail size={18} className="text-accent-yellow shrink-0" />
                    <a href="mailto:info@gadvedetrekkers.com" className="hover:text-accent-yellow transition-colors">info@gadvedetrekkers.com</a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-secondary-foreground/20 pt-8 text-center text-sm text-secondary-foreground/70">
              <p>&copy; {currentYear} Gadvede Trekkers. All Rights Reserved. Adventure Awaits!</p>
              <p className="mt-1">Designed with ❤️ by Hostinger Horizons</p>
            </div>
          </div>
        </footer>
      );
    };

    export default Footer;
  