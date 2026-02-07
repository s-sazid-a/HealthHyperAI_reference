import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface ScanResult {
  name: string;
  brand: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  allergens: string[];
  matchPercentage: number;
}

const mockScanResult: ScanResult = {
  name: "Organic Granola Cereal",
  brand: "Whole Foods Market",
  calories: 435,
  protein: 12,
  carbs: 68,
  fat: 14,
  allergens: ["Nuts", "Gluten"],
  matchPercentage: 87
};

const BarcodeScanner = () => {
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'result'>('idle');
  const [result, setResult] = useState<ScanResult | null>(null);

  const startScan = () => {
    setScanState('scanning');
    
    // Simulate scanning process
    setTimeout(() => {
      setScanState('result');
      setResult(mockScanResult);
    }, 3000);
  };

  const resetScan = () => {
    setScanState('idle');
    setResult(null);
  };

  return (
    <div className="glassmorphism bg-white/5 dark:bg-dark/30 rounded-xl p-6 border border-white/10 shadow-xl overflow-hidden card-3d">
      {/* Scanner UI */}
      <div className="h-[350px] bg-dark rounded-lg overflow-hidden relative">
        {/* Product image to scan - replaced with a gradient background for demo */}
        <div className="w-full h-full bg-gradient-to-br from-dark/80 to-primary/20"></div>
        
        {/* Scan overlay */}
        <AnimatePresence>
          {scanState === 'scanning' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-dark/80 flex flex-col items-center justify-center"
            >
              <div className="w-72 h-48 border-3 border-primary/90 rounded-lg relative">
                <motion.div 
                  className="absolute left-0 right-0 h-1 bg-primary/70 top-0"
                  animate={{ y: [0, 300, 0] }}
                  transition={{ 
                    duration: 2.5, 
                    repeat: Infinity,
                    ease: "easeInOut" 
                  }}
                ></motion.div>
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary"></div>
              </div>
              <p className="text-white mt-4">Scanning product...</p>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Result overlay */}
        <AnimatePresence>
          {scanState === 'result' && result && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-dark/90 p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-white font-medium">Scan Results</h4>
                <div className="px-2 py-1 rounded-full bg-primary/20 text-primary text-xs">{result.matchPercentage}% match</div>
              </div>
              
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-lg flex items-center justify-center">
                  <i className="ri-shopping-basket-2-line text-white text-xl"></i>
                </div>
                <div>
                  <h5 className="text-white font-medium">{result.name}</h5>
                  <p className="text-white/70 text-sm">350g, {result.brand}</p>
                </div>
              </div>
              
              <div className="glassmorphism bg-white/5 p-4 rounded-lg mb-4">
                <h5 className="text-white text-sm font-medium mb-2">Nutrition per 100g</h5>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-white/70 text-xs">Calories</p>
                    <p className="text-white font-medium">{result.calories} kcal</p>
                  </div>
                  <div>
                    <p className="text-white/70 text-xs">Protein</p>
                    <p className="text-white font-medium">{result.protein}g</p>
                  </div>
                  <div>
                    <p className="text-white/70 text-xs">Carbs</p>
                    <p className="text-white font-medium">{result.carbs}g</p>
                  </div>
                  <div>
                    <p className="text-white/70 text-xs">Fat</p>
                    <p className="text-white font-medium">{result.fat}g</p>
                  </div>
                </div>
              </div>
              
              {result.allergens.length > 0 && (
                <div className="glassmorphism bg-white/5 p-3 rounded-lg mb-4">
                  <div className="flex items-center">
                    <i className="ri-alert-line text-yellow-400 mr-2"></i>
                    <div>
                      <p className="text-white text-sm">Contains allergens: <span className="text-yellow-400">{result.allergens.join(', ')}</span></p>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex justify-between">
                <Button 
                  variant="glass" 
                  onClick={resetScan}
                  className="px-4 py-2 text-sm"
                >
                  <i className="ri-refresh-line mr-1"></i> Scan Again
                </Button>
                <Button 
                  variant="gradient" 
                  className="px-4 py-2 text-sm"
                >
                  <i className="ri-add-line mr-1"></i> Add to Log
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {(scanState === 'idle' || scanState === 'result') && (
        <div className="mt-4 text-center flex flex-col gap-2">
          <Button 
            variant="gradient" 
            onClick={startScan}
            className="inline-flex items-center"
          >
            <i className="ri-barcode-line mr-2"></i>
            {scanState === 'idle' ? 'Try Scanner Demo' : 'Try Again'}
          </Button>
          {scanState === 'idle' && (
            <div className="text-xs text-white/60">
              <a href="/how-it-works" className="hover:text-primary transition-colors">
                Learn more about our scanning technology →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BarcodeScanner;
