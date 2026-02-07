import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { fadeUp } from '@/lib/animations';

const HealthProfile = () => {
  const [showProfile, setShowProfile] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleExploreProfile = () => {
    setIsLoading(true);
    
    // Simulate loading delay
    setTimeout(() => {
      setIsLoading(false);
      setShowProfile(true);
    }, 1500);
  };

  const resetProfile = () => {
    setShowProfile(false);
  };

  return (
    <motion.div 
      className="glassmorphism bg-white/5 dark:bg-dark/30 rounded-xl p-6 border border-white/10 shadow-xl card-3d"
      variants={fadeUp}
    >
      {!showProfile && !isLoading && (
        <div className="flex flex-col items-center justify-center text-center py-8">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-primary/70 to-secondary/70 flex items-center justify-center mb-6">
            <i className="ri-user-heart-line text-white text-3xl"></i>
          </div>
          <h3 className="text-xl font-orbitron font-semibold mb-3">AI-Powered Health Profile</h3>
          <p className="opacity-80 mb-6 max-w-md">
            View your personalized health insights, nutrition analysis, and AI-generated recommendations tailored to your unique biometrics.
          </p>
          <Button
            variant="gradient"
            className="inline-flex items-center"
            onClick={handleExploreProfile}
          >
            <i className="ri-heart-pulse-line mr-2"></i>
            Try Personalized Health Demo
          </Button>
        </div>
      )}
      
      {isLoading && (
        <div className="flex flex-col items-center justify-center text-center py-14">
          <motion.div
            className="w-20 h-20 relative mb-6"
            animate={{ rotateY: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-full opacity-30 blur-md"></div>
            <motion.div 
              className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute inset-2 border-4 border-secondary rounded-full border-b-transparent"
              animate={{ rotate: -360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute inset-4 border-4 border-accent rounded-full border-l-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
          <h3 className="text-xl font-medium mb-2">Analyzing Health Data</h3>
          <p className="opacity-70 text-sm">Generating your personalized health insights...</p>
        </div>
      )}
      
      <AnimatePresence>
        {showProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-primary/70 to-secondary/70 flex items-center justify-center">
                  <i className="ri-user-line text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="font-medium">Alex's Health Profile</h4>
                  <p className="text-xs opacity-70">Last updated: Today at {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
              <div className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs">
                98% Complete
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="glassmorphism bg-white/5 p-4 rounded-lg">
                <h5 className="text-sm font-medium mb-3">Health Goals</h5>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Weight Management</span>
                      <span>78%</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-primary"
                        initial={{ width: "0%" }}
                        animate={{ width: "78%" }}
                        transition={{ duration: 1.5, delay: 0.2 }}
                      ></motion.div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Increase Energy</span>
                      <span>62%</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-secondary"
                        initial={{ width: "0%" }}
                        animate={{ width: "62%" }}
                        transition={{ duration: 1.5, delay: 0.4 }}
                      ></motion.div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Build Muscle</span>
                      <span>45%</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-accent"
                        initial={{ width: "0%" }}
                        animate={{ width: "45%" }}
                        transition={{ duration: 1.5, delay: 0.6 }}
                      ></motion.div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="glassmorphism bg-white/5 p-4 rounded-lg">
                <h5 className="text-sm font-medium mb-3">Nutritional Balance</h5>
                <div className="relative w-full aspect-square">
                  {/* SVG Donut Chart */}
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff10" strokeWidth="10" />
                    <motion.circle 
                      cx="50" cy="50" r="45" 
                      fill="none" 
                      stroke="#6E00FF" 
                      strokeWidth="10" 
                      strokeDasharray="282.6" 
                      initial={{ strokeDashoffset: 282.6 }}
                      animate={{ strokeDashoffset: 70.65 }}
                      transition={{ duration: 2, delay: 0.2 }}
                      transform="rotate(-90 50 50)" 
                    />
                    <circle cx="50" cy="50" r="35" fill="none" stroke="#ffffff10" strokeWidth="10" />
                    <motion.circle 
                      cx="50" cy="50" r="35" 
                      fill="none" 
                      stroke="#00D8FF" 
                      strokeWidth="10" 
                      strokeDasharray="219.8" 
                      initial={{ strokeDashoffset: 219.8 }}
                      animate={{ strokeDashoffset: 109.9 }}
                      transition={{ duration: 2, delay: 0.4 }}
                      transform="rotate(-90 50 50)" 
                    />
                    <circle cx="50" cy="50" r="25" fill="none" stroke="#ffffff10" strokeWidth="10" />
                    <motion.circle 
                      cx="50" cy="50" r="25" 
                      fill="none" 
                      stroke="#FF36B9" 
                      strokeWidth="10" 
                      strokeDasharray="157" 
                      initial={{ strokeDashoffset: 157 }}
                      animate={{ strokeDashoffset: 78.5 }}
                      transition={{ duration: 2, delay: 0.6 }}
                      transform="rotate(-90 50 50)" 
                    />
                    <motion.text 
                      x="50" y="50" 
                      textAnchor="middle" 
                      dominantBaseline="middle" 
                      fontSize="12" 
                      fill="currentColor" 
                      className="font-medium"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2 }}
                    >
                      85%
                    </motion.text>
                  </svg>
                  
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex space-x-3 text-xs">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-1"></div>
                      <span>Carbs</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-secondary mr-1"></div>
                      <span>Protein</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-accent mr-1"></div>
                      <span>Fats</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="glassmorphism bg-white/5 p-4 rounded-lg mb-4">
              <h5 className="text-sm font-medium mb-3">Personalized Recommendations</h5>
              <div className="space-y-3">
                <motion.div 
                  className="flex items-start"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 mr-3 flex-shrink-0">
                    <i className="ri-timer-line text-primary"></i>
                  </div>
                  <div>
                    <h6 className="text-sm font-medium">Intermittent Fasting</h6>
                    <p className="text-xs opacity-70">Based on your metabolism and energy goals, try 16:8 fasting pattern</p>
                  </div>
                </motion.div>
                <motion.div 
                  className="flex items-start"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center mt-0.5 mr-3 flex-shrink-0">
                    <i className="ri-restaurant-line text-secondary"></i>
                  </div>
                  <div>
                    <h6 className="text-sm font-medium">Increase Protein Intake</h6>
                    <p className="text-xs opacity-70">You're 15g below your daily target - add lean protein to dinner</p>
                  </div>
                </motion.div>
                <motion.div 
                  className="flex items-start"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center mt-0.5 mr-3 flex-shrink-0">
                    <i className="ri-heart-pulse-line text-accent"></i>
                  </div>
                  <div>
                    <h6 className="text-sm font-medium">Cardiovascular Exercise</h6>
                    <p className="text-xs opacity-70">Add 20min moderate cardio 3x weekly to improve heart health</p>
                  </div>
                </motion.div>
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button 
                variant="glass" 
                onClick={resetProfile}
                className="px-4 py-2 text-sm"
              >
                <i className="ri-arrow-left-line mr-1"></i> Back to Overview
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HealthProfile;
