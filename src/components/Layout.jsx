import React from 'react';
    import Navbar from '@/components/Navbar';
    import Footer from '@/components/Footer';
    import { ArrowUpCircle } from 'lucide-react';
    import { motion, AnimatePresence } from 'framer-motion';
    import { useLocation } from 'react-router-dom';

    const Layout = ({ children }) => {
      const [showScrollTop, setShowScrollTop] = React.useState(false);
      const location = useLocation();

      React.useEffect(() => {
        const checkScrollTop = () => {
          if (!showScrollTop && window.pageYOffset > 400) {
            setShowScrollTop(true);
          } else if (showScrollTop && window.pageYOffset <= 400) {
            setShowScrollTop(false);
          }
        };
        window.addEventListener('scroll', checkScrollTop);
        return () => window.removeEventListener('scroll', checkScrollTop);
      }, [showScrollTop]);

      const scrollTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      return (
        <div className="flex flex-col min-h-screen bg-background">
          <Navbar />
          <main className="flex-grow pt-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
          <Footer />
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                onClick={scrollTop}
                className="fixed bottom-6 right-6 p-3 bg-accent-yellow text-background rounded-full shadow-lg hover:bg-primary transition-colors z-50"
                aria-label="Scroll to top"
              >
                <ArrowUpCircle size={28} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      );
    };

    export default Layout;