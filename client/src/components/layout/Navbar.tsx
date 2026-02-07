import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useDarkMode } from '@/hooks/useDarkMode';

const Navbar = () => {
  const [location] = useLocation();
  const { isDarkMode, toggleTheme } = useDarkMode();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 glassmorphism ${
        scrolled ? 'bg-white/10 dark:bg-dark/30' : 'bg-transparent'
      } backdrop-blur-md border-b border-white/10 transition-all duration-300`}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link href="/how-it-works" className="group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center transition-transform duration-300 group-hover:scale-110 relative overflow-hidden">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                  <path d="M2 12h2c4.97 0 9-4.03 9-9v-.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M20 12h-2c-4.97 0-9 4.03-9 9v.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4.24 16.5C6.65 19.68 10.53 21.75 15 21.75h1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M19.76 7.5C17.35 4.32 13.47 2.25 9 2.25H8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-secondary/30 animate-pulse-slow"></div>
              </div>
            </Link>
            <Link href="/">
              <div className="flex items-center">
                <span className="font-orbitron text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  Health<span className="text-secondary">Sync</span>
                </span>
                <span className="relative font-orbitron ml-0.5 text-xl font-bold">
                  <span className="text-accent">AI</span>
                  <span className="absolute -top-1 -right-2 w-2 h-2 rounded-full bg-accent animate-pulse-slow"></span>
                </span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/features" className={`text-sm hover:text-primary transition-colors duration-300 ${location === '/features' ? 'text-primary' : ''}`}>
              Features
            </Link>
            <Link href="/how-it-works" className={`text-sm hover:text-primary transition-colors duration-300 ${location === '/how-it-works' ? 'text-primary' : ''}`}>
              How It Works
            </Link>
            <Link href="/pricing" className={`text-sm hover:text-primary transition-colors duration-300 ${location === '/pricing' ? 'text-primary' : ''}`}>
              Pricing
            </Link>
            <Link href="/testimonials" className={`text-sm hover:text-primary transition-colors duration-300 ${location === '/testimonials' ? 'text-primary' : ''}`}>
              Testimonials
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button 
              variant="glass" 
              size="icon"
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full bg-light/10 dark:bg-dark/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <i className={`${isDarkMode ? 'ri-sun-line' : 'ri-moon-line'} text-xl`}></i>
            </Button>
            
            <Link href="/signup">
              <Button
                variant="gradient"
                className="hidden md:flex items-center px-6 py-2"
              >
                <span>Try Free</span>
                <i className="ri-arrow-right-line ml-2"></i>
              </Button>
            </Link>
            
            <Button
              variant="glass"
              size="icon"
              onClick={toggleMobileMenu}
              className="md:hidden w-10 h-10 rounded-full"
            >
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl`}></i>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden glassmorphism fixed top-[4rem] left-0 right-0 z-50 bg-white/10 dark:bg-dark/90 backdrop-blur-md border-b border-white/10"
        >
          <div className="container mx-auto px-4 py-6 flex flex-col space-y-5">
            <Link
              href="/features"
              className="text-sm hover:text-primary transition-colors duration-300 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/how-it-works"
              className="text-sm hover:text-primary transition-colors duration-300 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              How It Works
            </Link>
            <Link
              href="/pricing"
              className="text-sm hover:text-primary transition-colors duration-300 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/testimonials"
              className="text-sm hover:text-primary transition-colors duration-300 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Testimonials
            </Link>
            <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
              <Button
                variant="gradient"
                className="w-full justify-center"
              >
                <span>Try Free</span>
                <i className="ri-arrow-right-line ml-2"></i>
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
