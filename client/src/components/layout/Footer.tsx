import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { staggerContainer, fadeUp } from '@/lib/animations';

const Footer = () => {
  return (
    <motion.footer 
      className="py-12 relative"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <motion.div variants={fadeUp}>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center relative overflow-hidden">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                  <path d="M2 12h2c4.97 0 9-4.03 9-9v-.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M20 12h-2c-4.97 0-9 4.03-9 9v.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4.24 16.5C6.65 19.68 10.53 21.75 15 21.75h1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M19.76 7.5C17.35 4.32 13.47 2.25 9 2.25H8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-secondary/30 animate-pulse-slow"></div>
              </div>
              <div className="flex items-center">
                <span className="font-orbitron text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  Health<span className="text-secondary">Sync</span>
                </span>
                <span className="relative font-orbitron ml-0.5 text-xl font-bold">
                  <span className="text-accent">AI</span>
                  <span className="absolute -top-1 -right-2 w-2 h-2 rounded-full bg-accent animate-pulse-slow"></span>
                </span>
              </div>
            </div>
            
            <p className="opacity-70 mb-6">
              Revolutionizing health and wellness with cutting-edge AI technology.
            </p>
            
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/10 transition-colors">
                <i className="ri-twitter-x-line"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/10 transition-colors">
                <i className="ri-instagram-line"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/10 transition-colors">
                <i className="ri-facebook-circle-line"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/10 transition-colors">
                <i className="ri-linkedin-box-line"></i>
              </a>
            </div>
          </motion.div>
          
          <motion.div variants={fadeUp}>
            <h4 className="font-orbitron font-semibold mb-4">Features</h4>
            <ul className="space-y-2">
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Barcode Scanner</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Food Recognition</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Health Personalization</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Meal Planning</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Expert Consultations</a></li>
            </ul>
          </motion.div>
          
          <motion.div variants={fadeUp}>
            <h4 className="font-orbitron font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Our Team</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Press</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </motion.div>
          
          <motion.div variants={fadeUp}>
            <h4 className="font-orbitron font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="opacity-70 hover:opacity-100 hover:text-primary transition-colors">Cookie Policy</a></li>
            </ul>
          </motion.div>
        </div>
        
        <motion.div 
          variants={fadeUp}
          className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="opacity-70 text-sm">
            &copy; {new Date().getFullYear()} HealthSyncAI. All rights reserved.
          </p>
          
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="text-sm opacity-70 hover:opacity-100 hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link href="#" className="text-sm opacity-70 hover:opacity-100 hover:text-primary transition-colors">
              Terms
            </Link>
            <Link href="#" className="text-sm opacity-70 hover:opacity-100 hover:text-primary transition-colors">
              Cookies
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
