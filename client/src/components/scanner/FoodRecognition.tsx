import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import NeuralNetwork from '@/components/icons/NeuralNetwork';

// Component for simulating food recognition with computer vision
const FoodRecognition = () => {
  const [demoActive, setDemoActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const startDemo = () => {
    setDemoActive(true);
    setIsProcessing(true);
    
    // Simulate processing time
    setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
  };

  const resetDemo = () => {
    setDemoActive(false);
    setIsProcessing(false);
  };

  return (
    <div className="glassmorphism bg-white/5 dark:bg-dark/30 rounded-xl p-6 border border-white/10 shadow-xl card-3d overflow-hidden relative">
      <div className="aspect-video bg-dark rounded-lg overflow-hidden relative">
        {/* Simulated food image with gradient background */}
        <div className="w-full h-full bg-gradient-to-br from-dark/70 to-primary/10"></div>
        
        {/* Processing Overlay */}
        <AnimatePresence>
          {isProcessing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-dark/80 flex flex-col items-center justify-center z-10"
            >
              <div className="mb-4 relative">
                <motion.div
                  className="w-16 h-16 border-4 border-primary rounded-full border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 border-4 border-secondary rounded-full border-t-transparent"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <p className="text-white/70 text-sm">AI analyzing meal composition...</p>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Analysis Overlay */}
        <AnimatePresence>
          {demoActive && !isProcessing && (
            <div className="absolute inset-0">
              {/* Food detection outline */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
                <motion.rect 
                  x="100" y="80" width="180" height="120" 
                  fill="none" 
                  stroke="#00D8FF" 
                  strokeWidth="2" 
                  strokeDasharray="8 4" 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                />
                <motion.text 
                  x="105" y="75" 
                  fill="#00D8FF" 
                  fontSize="12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  Spinach Salad
                </motion.text>
                
                <motion.rect 
                  x="310" y="160" width="150" height="100" 
                  fill="none" 
                  stroke="#FF36B9" 
                  strokeWidth="2" 
                  strokeDasharray="8 4" 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                />
                <motion.text 
                  x="315" y="155" 
                  fill="#FF36B9" 
                  fontSize="12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1, duration: 0.5 }}
                >
                  Grilled Salmon
                </motion.text>
                
                <motion.rect 
                  x="140" y="230" width="120" height="80" 
                  fill="none" 
                  stroke="#6E00FF" 
                  strokeWidth="2" 
                  strokeDasharray="8 4" 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3, duration: 0.5 }}
                />
                <motion.text 
                  x="145" y="225" 
                  fill="#6E00FF" 
                  fontSize="12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 0.5 }}
                >
                  Sweet Potato
                </motion.text>
              </svg>
              
              {/* Analysis Data */}
              <motion.div 
                className="absolute bottom-0 left-0 right-0 p-4 glassmorphism bg-dark/70"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.7, duration: 0.5 }}
              >
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-white font-medium">Meal Analysis</h4>
                  <div className="px-2 py-1 rounded-full bg-green-500/20 text-green-500 text-xs">Healthy Choice!</div>
                </div>
                
                <div className="flex space-x-4 mb-3">
                  <div className="flex flex-col items-center">
                    <motion.div 
                      className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center"
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.8, type: "spring" }}
                    >
                      <span className="text-white font-medium text-sm">520</span>
                    </motion.div>
                    <span className="text-white/70 text-xs mt-1">Calories</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <motion.div 
                      className="w-10 h-10 rounded-full border-2 border-secondary flex items-center justify-center"
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 2.0, type: "spring" }}
                    >
                      <span className="text-white font-medium text-sm">38g</span>
                    </motion.div>
                    <span className="text-white/70 text-xs mt-1">Protein</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <motion.div 
                      className="w-10 h-10 rounded-full border-2 border-accent flex items-center justify-center"
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 2.2, type: "spring" }}
                    >
                      <span className="text-white font-medium text-sm">32g</span>
                    </motion.div>
                    <span className="text-white/70 text-xs mt-1">Carbs</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <motion.div 
                      className="w-10 h-10 rounded-full border-2 border-yellow-400 flex items-center justify-center"
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 2.4, type: "spring" }}
                    >
                      <span className="text-white font-medium text-sm">18g</span>
                    </motion.div>
                    <span className="text-white/70 text-xs mt-1">Fats</span>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <Button 
                    variant="glass" 
                    onClick={resetDemo}
                    className="px-4 py-2 text-sm"
                  >
                    <i className="ri-refresh-line mr-1"></i> Try Again
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Neural Network Visualization */}
      <motion.div 
        className="absolute -bottom-8 -right-8 w-20 h-20 glassmorphism bg-dark/30 rounded-xl border border-primary/30 shadow-lg flex items-center justify-center overflow-hidden"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      >
        <NeuralNetwork size={40} />
      </motion.div>
      
      {/* Demo Button */}
      {!demoActive && (
        <div className="mt-4 text-center">
          <Button 
            variant="gradient" 
            onClick={startDemo}
            className="inline-flex items-center"
          >
            <i className="ri-camera-3-line mr-2"></i>
            Try Food Recognition Demo
          </Button>
          <div className="mt-3 text-xs text-white/60">
            <a href="/how-it-works" className="hover:text-primary transition-colors">
              Learn more about our AI recognition technology →
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default FoodRecognition;
