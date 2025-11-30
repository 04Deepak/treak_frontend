
    import React, { useState, useEffect } from 'react';
    import { Link, NavLink } from 'react-router-dom';
    import { Button } from '@/components/ui/button';
    import { MountainSnow, Menu, X, Phone } from 'lucide-react';
    import { motion } from 'framer-motion';
    import logo from '../assets/logo.png';


    const navLinks = [
      { to: '/', label: 'Home' },
      { to: '/treks', label: 'Treks & Adventures' },
      { to: '/events', label: 'Camping & Events' },
      { to: '/community', label: 'Community' },
      { to: '/about', label: 'About Us' },
      { to: '/contact', label: 'Contact' },
    ];

    const Navbar = () => {
      const [isOpen, setIsOpen] = useState(false);
      const [isScrolled, setIsScrolled] = useState(false);

      useEffect(() => {
        const handleScroll = () => {
          setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
      }, []);

      const activeLinkStyle = "text-accent-yellow font-semibold relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-full after:h-[2px] after:bg-accent-yellow";
      const inactiveLinkStyle = "hover:text-sky-blue transition-colors";

      return (
        <motion.nav 
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/90 shadow-lg backdrop-blur-md py-3' : 'bg-transparent py-5'}`}
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        >
          <div className="container mx-auto px-4 flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src={logo}                      // ✅ using imported variable
                alt="TreknBook Logo" 
                className="h-10 w-auto hover:scale-105 transition-transform duration-300"
              />
              <span className="text-2xl font-bold font-heading text-[#ff752d] hover:text-accent-yellow transition-colors">
                TreknBook
              </span>

            </Link>


            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => `${isActive ? activeLinkStyle : inactiveLinkStyle} text-sm font-medium`}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            
            <div className="hidden md:flex items-center space-x-3">
               <Button 
                variant="outline" 
                size="sm" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                asChild
               >
                 <a href="tel:+910000000000">
                  <Phone size={16} className="mr-2" /> Call Us
                 </a>
               </Button>
               <Button 
                className="bg-accent-yellow text-black hover:bg-accent-yellow/90 animate-pulse-glow" 
                size="sm"
                asChild
               >
                 <Link to="/contact#inquiry-form">Join Us</Link>
               </Button>
            </div>


            <div className="md:hidden">
              <Button variant="ghost" onClick={() => setIsOpen(!isOpen)} className="text-primary">
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <motion.div 
              className="md:hidden absolute top-full left-0 right-0 bg-background/95 shadow-xl py-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="container mx-auto px-4 flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) => `${isActive ? activeLinkStyle : inactiveLinkStyle} text-lg py-2 text-center`}
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Button 
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full"
                  asChild
                 >
                   <a href="tel:+910000000000">
                    <Phone size={16} className="mr-2" /> Call Us
                   </a>
                 </Button>
                <Button 
                  className="bg-accent-yellow text-black hover:bg-accent-yellow/90 w-full" 
                  onClick={() => { setIsOpen(false); document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' }); }}
                >
                  Join Us
                </Button>
              </div>
            </motion.div>
          )}
        </motion.nav>
      );
    };

    export default Navbar;
  