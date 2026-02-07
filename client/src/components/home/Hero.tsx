
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { staggerContainer, fadeUp, slideInLeft, slideInRight, floatAnimation } from '@/lib/animations';
import Navbar from '@/components/layout/Navbar';

const Hero = () => {
  return (
    <section className="h-[calc(100vh-4rem)] relative overflow-hidden flex flex-col" id="hero">
      {/* Hero section navbar */}
      <div className="relative z-50">
        <Navbar />
      </div>

      {/* Abstract background elements */}
      <div className="absolute top-0 right-0 w-full h-full bg-data-grid opacity-20 z-0"></div>
      <div className="absolute top-8 right-16 w-48 h-48 rounded-full bg-primary/20 blur-3xl"></div>
      <div className="absolute bottom-8 left-16 w-64 h-64 rounded-full bg-secondary/20 blur-3xl"></div>

      {/* Main content area */}
      <div className="container mx-auto px-4 relative z-10 flex-grow flex items-center py-6">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Content Section */}
          <motion.div variants={slideInLeft}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-orbitron font-bold leading-tight mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                AI-Powered
              </span> Health Revolution
            </h1>

            <p className="text-base md:text-lg mb-6 opacity-90 max-w-lg">
              Transform your wellness journey with cutting-edge AI technology that analyzes, personalizes, and optimizes your health in real-time.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="#signup">
                <Button variant="gradient" size="lg">
                  Start Your Journey
                  <i className="ri-arrow-right-line ml-2"></i>
                </Button>
              </Link>

              <Link href="#demo">
                <Button variant="outline" size="lg" className="border-primary/30 dark:border-primary/20 text-primary hover:bg-primary/10">
                  Watch Demo
                  <i className="ri-play-circle-line ml-2"></i>
                </Button>
              </Link>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-dark bg-gradient-to-r from-blue-400 to-purple-400"></div>
                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-dark bg-gradient-to-r from-green-400 to-blue-400"></div>
                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-dark bg-gradient-to-r from-pink-400 to-purple-400"></div>
              </div>
              <div>
                <div className="flex items-center">
                  <div className="flex">
                    <i className="ri-star-fill text-yellow-400"></i>
                    <i className="ri-star-fill text-yellow-400"></i>
                    <i className="ri-star-fill text-yellow-400"></i>
                    <i className="ri-star-fill text-yellow-400"></i>
                    <i className="ri-star-fill text-yellow-400"></i>
                  </div>
                  <span className="ml-2 font-medium">4.9/5</span>
                </div>
                <p className="text-sm opacity-70">From 10,000+ happy users</p>
              </div>
            </div>
          </motion.div>

          {/* App Preview Section */}
          <motion.div variants={slideInRight} className="relative">
            <div className="relative mx-auto w-full max-w-[280px] md:max-w-sm">
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-xl"
                animate={{ boxShadow: ['0 0 15px 0 rgba(110, 0, 255, 0.7)', '0 0 25px 5px rgba(110, 0, 255, 0.9)', '0 0 15px 0 rgba(110, 0, 255, 0.7)'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="relative glassmorphism bg-white/10 dark:bg-dark/30 border border-white/20 rounded-3xl overflow-hidden shadow-2xl card-3d">
                {/* Phone frame */}
                <div className="relative p-4">
                  <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-white/20 rounded-full"></div>

                  {/* App Screen */}
                  <div className="aspect-[9/19] bg-dark rounded-2xl overflow-hidden">
                    {/* App UI */}
                    <div className="h-full grid-bg relative">
                      {/* App Status Bar */}
                      <div className="p-4 flex justify-between items-center border-b border-white/10">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                            <i className="ri-pulse-line text-white text-xs"></i>
                          </div>
                          <span className="ml-2 text-xs font-orbitron text-white">HealthSync<span className="text-accent">AI</span></span>
                        </div>
                        <div className="flex space-x-2">
                          <i className="ri-wifi-line text-white/70 text-xs"></i>
                          <i className="ri-battery-line text-white/70 text-xs"></i>
                        </div>
                      </div>

                      {/* App Content */}
                      <div className="p-4">
                        <div className="text-xs text-white/70 mb-2">Health Dashboard</div>
                        <div className="text-sm text-white font-medium mb-4">Good morning, Alex!</div>

                        {/* Health Stats */}
                        <div className="grid grid-cols-2 gap-2 mb-4">
                          <div className="glassmorphism bg-white/5 p-3 rounded-lg">
                            <div className="text-xs text-white/70">Calories</div>
                            <div className="text-sm text-white font-medium">1,480 / 2,100</div>
                            <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                              <motion.div 
                                className="h-full bg-gradient-to-r from-primary to-secondary"
                                initial={{ width: "0%" }}
                                animate={{ width: "70%" }}
                                transition={{ duration: 1, delay: 0.5 }}
                              />
                            </div>
                          </div>
                          <div className="glassmorphism bg-white/5 p-3 rounded-lg">
                            <div className="text-xs text-white/70">Protein</div>
                            <div className="text-sm text-white font-medium">75g / 120g</div>
                            <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                              <motion.div 
                                className="h-full bg-gradient-to-r from-primary to-secondary"
                                initial={{ width: "0%" }}
                                animate={{ width: "60%" }}
                                transition={{ duration: 1, delay: 0.7 }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* AI Scan Button */}
                        <Link href="/how-it-works">
                          <div className="glassmorphism bg-white/5 p-4 rounded-lg mb-4 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-xs text-white/70">AI Food Scanner</div>
                                <div className="text-sm text-white font-medium">Scan your meal</div>
                              </div>
                              <motion.div 
                                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <i className="ri-scan-line text-white"></i>
                              </motion.div>
                            </div>
                          </div>
                        </Link>

                        {/* Recommendations */}
                        <div className="text-xs text-white/70 mb-2">Personalized Recommendations</div>
                        <motion.div 
                          className="glassmorphism bg-white/5 p-3 rounded-lg mb-3 border border-white/10"
                          whileHover={{ scale: 1.02 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                          <div className="flex items-center">
                            <i className="ri-heart-pulse-line text-accent mr-2"></i>
                            <div>
                              <div className="text-xs text-white font-medium">Increase water intake</div>
                              <div className="text-xs text-white/70">Help regulate blood pressure</div>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div 
                          className="glassmorphism bg-white/5 p-3 rounded-lg border border-white/10"
                          whileHover={{ scale: 1.02 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                          <div className="flex items-center">
                            <i className="ri-mental-health-line text-secondary mr-2"></i>
                            <div>
                              <div className="text-xs text-white font-medium">10min meditation</div>
                              <div className="text-xs text-white/70">Reduce stress hormone levels</div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div 
                className="absolute -top-5 -right-8 w-16 h-16 glassmorphism bg-white/10 dark:bg-primary/10 rounded-xl border border-white/20 shadow-lg flex items-center justify-center"
                variants={floatAnimation}
                initial="initial"
                animate="animate"
              >
                <i className="ri-heart-pulse-line text-2xl text-accent"></i>
              </motion.div>

              <motion.div 
                className="absolute -bottom-10 -left-8 w-20 h-20 glassmorphism bg-white/10 dark:bg-secondary/10 rounded-xl border border-white/20 shadow-lg flex items-center justify-center"
                variants={floatAnimation}
                initial="initial"
                animate="animate"
                style={{ animationDelay: "1s" }}
              >
                <i className="ri-microscope-line text-2xl text-secondary"></i>
              </motion.div>

              <motion.div 
                className="absolute bottom-20 -right-12 w-14 h-14 glassmorphism bg-white/10 dark:bg-accent/10 rounded-xl border border-white/20 shadow-lg flex items-center justify-center"
                variants={floatAnimation}
                initial="initial"
                animate="animate"
                style={{ animationDelay: "0.5s" }}
              >
                <i className="ri-pulse-line text-2xl text-primary"></i>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
