import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

interface MealPlannerProps {
  isOpen: boolean;
  onClose: () => void;
}

type DietaryPreference = 'omnivore' | 'vegetarian' | 'vegan' | 'keto' | 'paleo';
type MealCount = 3 | 4 | 5 | 6;
type FitnessGoal = 'weight-loss' | 'maintenance' | 'muscle-gain';

interface MealPlan {
  breakfasts: string[];
  lunches: string[];
  dinners: string[];
  snacks: string[];
}

// Sample meal plans based on dietary preferences
const mealPlans: Record<DietaryPreference, MealPlan> = {
  omnivore: {
    breakfasts: [
      'Scrambled eggs with spinach and whole-grain toast',
      'Greek yogurt with berries and granola',
      'Oatmeal with banana and almond butter'
    ],
    lunches: [
      'Grilled chicken salad with mixed greens',
      'Turkey and avocado wrap with vegetable soup',
      'Quinoa bowl with roasted vegetables and salmon'
    ],
    dinners: [
      'Baked cod with roasted sweet potatoes and broccoli',
      'Lean beef stir-fry with brown rice and vegetables',
      'Herb-roasted chicken with quinoa and green beans'
    ],
    snacks: [
      'Apple with 1 tbsp almond butter',
      'Greek yogurt with berries',
      'Handful of mixed nuts',
      'Carrot sticks with hummus'
    ]
  },
  vegetarian: {
    breakfasts: [
      'Greek yogurt parfait with granola and mixed berries',
      'Avocado toast with poached eggs',
      'Smoothie bowl with fruits, nuts and seeds'
    ],
    lunches: [
      'Mediterranean salad with feta cheese and olives',
      'Vegetable and cheese quesadilla with black beans',
      'Lentil soup with whole grain bread'
    ],
    dinners: [
      'Vegetable stir-fry with tofu and brown rice',
      'Eggplant parmesan with side salad',
      'Black bean and sweet potato enchiladas'
    ],
    snacks: [
      'Cottage cheese with pineapple',
      'Hard-boiled eggs',
      'Trail mix with dried fruits and nuts',
      'Greek yogurt with honey'
    ]
  },
  vegan: {
    breakfasts: [
      'Overnight oats with almond milk, chia seeds and berries',
      'Tofu scramble with vegetables and whole grain toast',
      'Smoothie with spinach, banana, and plant-based protein'
    ],
    lunches: [
      'Quinoa salad with chickpeas and roasted vegetables',
      'Lentil and vegetable soup with crusty bread',
      'Buddha bowl with tahini dressing'
    ],
    dinners: [
      'Chickpea and vegetable curry with brown rice',
      'Lentil bolognese with whole wheat pasta',
      'Stuffed bell peppers with quinoa and black beans'
    ],
    snacks: [
      'Edamame beans',
      'Apple slices with almond butter',
      'Roasted chickpeas',
      'Hummus with vegetable sticks'
    ]
  },
  keto: {
    breakfasts: [
      'Avocado and bacon omelet',
      'Chia pudding with coconut milk and berries',
      'Keto coffee with MCT oil and butter'
    ],
    lunches: [
      'Tuna salad with olive oil mayonnaise in lettuce wraps',
      'Grilled chicken Caesar salad (no croutons)',
      'Zucchini noodles with pesto and grilled salmon'
    ],
    dinners: [
      'Baked salmon with asparagus and hollandaise sauce',
      'Beef and broccoli stir-fry (no rice)',
      'Cauliflower crust pizza with cheese and vegetables'
    ],
    snacks: [
      'Cheese and salami roll-ups',
      'Celery with cream cheese',
      'Hard-boiled eggs with avocado',
      'Handful of macadamia nuts'
    ]
  },
  paleo: {
    breakfasts: [
      'Sweet potato and bacon hash with fried eggs',
      'Grain-free banana pancakes with berries',
      'Avocado and smoked salmon with herbs'
    ],
    lunches: [
      'Cobb salad with grilled chicken and avocado',
      'Lettuce wraps with ground turkey and vegetables',
      'Butternut squash soup with bone broth'
    ],
    dinners: [
      'Baked salmon with roasted Brussels sprouts',
      'Grilled steak with sweet potato and vegetables',
      'Roast chicken with herb-roasted vegetables'
    ],
    snacks: [
      'Beef jerky',
      'Mixed berries with coconut cream',
      'Baked sweet potato wedges',
      'Hard-boiled eggs'
    ]
  }
};

// Helper to add or reduce calories based on fitness goal
const adjustMealsForFitnessGoal = (plan: MealPlan, fitnessGoal: FitnessGoal, mealCount: MealCount): string[] => {
  const dailyPlans: string[] = [];
  
  // Generate 3 days of meal plans
  for (let day = 1; day <= 3; day++) {
    const dayPlan: string[] = [];
    const breakfastIndex = (day - 1) % plan.breakfasts.length;
    const lunchIndex = (day - 1) % plan.lunches.length;
    const dinnerIndex = (day - 1) % plan.dinners.length;
    
    dayPlan.push(`Day ${day}`);
    dayPlan.push(`Breakfast: ${plan.breakfasts[breakfastIndex]}`);
    dayPlan.push(`Lunch: ${plan.lunches[lunchIndex]}`);
    dayPlan.push(`Dinner: ${plan.dinners[dinnerIndex]}`);
    
    // Add snacks based on meal count and fitness goal
    if (mealCount >= 4) {
      const morningSnackIndex = (day - 1) % plan.snacks.length;
      dayPlan.push(`Morning Snack: ${plan.snacks[morningSnackIndex]}`);
    }
    
    if (mealCount >= 5) {
      const afternoonSnackIndex = (day * 2 - 1) % plan.snacks.length;
      dayPlan.push(`Afternoon Snack: ${plan.snacks[afternoonSnackIndex]}`);
    }
    
    if (mealCount >= 6) {
      const eveningSnackIndex = (day * 3 - 1) % plan.snacks.length;
      dayPlan.push(`Evening Snack: ${plan.snacks[eveningSnackIndex]}`);
    }
    
    // Add goal-specific note
    if (fitnessGoal === 'weight-loss') {
      dayPlan.push('Note: Reduced portion sizes recommended. Aim for 500 calorie deficit per day.');
    } else if (fitnessGoal === 'muscle-gain') {
      dayPlan.push('Note: Increase protein portions by 25%. Add 300-500 calories per day.');
    }
    
    dailyPlans.push(dayPlan.join('\n'));
  }
  
  return dailyPlans;
};

const MealPlanner = ({ isOpen, onClose }: MealPlannerProps) => {
  const [step, setStep] = useState(1);
  const [dietaryPreference, setDietaryPreference] = useState<DietaryPreference>('omnivore');
  const [mealCount, setMealCount] = useState<MealCount>(3);
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal>('maintenance');
  const [mealPlan, setMealPlan] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  
  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      generateMealPlan();
    }
  };
  
  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onClose();
    }
  };
  
  const generateMealPlan = () => {
    setLoading(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const generatedPlan = adjustMealsForFitnessGoal(
        mealPlans[dietaryPreference],
        fitnessGoal,
        mealCount
      );
      setMealPlan(generatedPlan);
      setStep(4);
      setLoading(false);
    }, 2500);
  };
  
  const resetAndClose = () => {
    setStep(1);
    setDietaryPreference('omnivore');
    setMealCount(3);
    setFitnessGoal('maintenance');
    setMealPlan([]);
    onClose();
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={resetAndClose}>
      <DialogContent className="glassmorphism dark:bg-black/40 bg-white/70 backdrop-blur-xl border border-white/20 shadow-2xl max-w-xl mx-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-orbitron bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary pb-1">
            AI Meal Planner
          </DialogTitle>
          <DialogDescription>
            Let our AI create a personalized meal plan for you based on your preferences and goals.
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-6 relative">
          {/* Step indicators */}
          <div className="flex mb-8 relative">
            <div className="absolute top-[9px] left-0 right-0 h-[2px] bg-white/10 -z-10"></div>
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex-1 flex flex-col items-center">
                <div 
                  className={`w-5 h-5 rounded-full mb-2 flex items-center justify-center ${
                    s < step ? 'bg-primary text-white' : 
                    s === step ? 'bg-gradient-to-r from-primary to-secondary text-white' : 
                    'bg-white/10 text-white/50'
                  }`}
                >
                  {s < 4 ? s : '✓'}
                </div>
                <span className={`text-xs ${s <= step ? 'text-white/80' : 'text-white/40'}`}>
                  {s === 1 ? 'Diet' : s === 2 ? 'Meals' : s === 3 ? 'Goals' : 'Plan'}
                </span>
              </div>
            ))}
          </div>
          
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-lg font-medium mb-4">What is your dietary preference?</h3>
                <RadioGroup 
                  value={dietaryPreference} 
                  onValueChange={(value) => setDietaryPreference(value as DietaryPreference)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="omnivore" id="omnivore" />
                    <Label htmlFor="omnivore">Omnivore (Includes all food groups)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="vegetarian" id="vegetarian" />
                    <Label htmlFor="vegetarian">Vegetarian (No meat)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="vegan" id="vegan" />
                    <Label htmlFor="vegan">Vegan (No animal products)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="keto" id="keto" />
                    <Label htmlFor="keto">Keto (Low carb, high fat)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="paleo" id="paleo" />
                    <Label htmlFor="paleo">Paleo (Ancestral diet)</Label>
                  </div>
                </RadioGroup>
              </motion.div>
            )}
            
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-lg font-medium mb-4">How many meals per day?</h3>
                <div className="mb-8">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">3 meals</span>
                    <span className="text-sm">6 meals</span>
                  </div>
                  <Slider
                    defaultValue={[mealCount]}
                    min={3}
                    max={6}
                    step={1}
                    onValueChange={(value) => setMealCount(value[0] as MealCount)}
                    className="mb-4"
                  />
                  <div className="text-center font-medium">
                    {mealCount} meals per day
                  </div>
                </div>
                
                <div className="p-4 bg-white/10 rounded-lg">
                  <div className="flex items-start">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mt-0.5 mr-3 flex-shrink-0">
                      <i className="ri-information-line text-primary"></i>
                    </div>
                    <p className="text-sm opacity-80">
                      Multiple smaller meals can help maintain stable blood sugar and energy levels throughout the day. For muscle building, 5-6 meals may be beneficial, while 3-4 meals works well for most people.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
            
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-lg font-medium mb-4">What is your fitness goal?</h3>
                <RadioGroup 
                  value={fitnessGoal} 
                  onValueChange={(value) => setFitnessGoal(value as FitnessGoal)}
                  className="space-y-4"
                >
                  <div className="flex p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                    <div className="flex items-center space-x-2 flex-1">
                      <RadioGroupItem value="weight-loss" id="weight-loss" />
                      <div>
                        <Label htmlFor="weight-loss" className="font-medium">Weight Loss</Label>
                        <p className="text-sm opacity-70">Caloric deficit with higher protein</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center">
                      <i className="ri-scales-line text-xl text-primary/80"></i>
                    </div>
                  </div>
                  
                  <div className="flex p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                    <div className="flex items-center space-x-2 flex-1">
                      <RadioGroupItem value="maintenance" id="maintenance" />
                      <div>
                        <Label htmlFor="maintenance" className="font-medium">Maintenance</Label>
                        <p className="text-sm opacity-70">Balanced nutrition to maintain weight</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center">
                      <i className="ri-refresh-line text-xl text-secondary/80"></i>
                    </div>
                  </div>
                  
                  <div className="flex p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                    <div className="flex items-center space-x-2 flex-1">
                      <RadioGroupItem value="muscle-gain" id="muscle-gain" />
                      <div>
                        <Label htmlFor="muscle-gain" className="font-medium">Muscle Gain</Label>
                        <p className="text-sm opacity-70">Caloric surplus with higher protein</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center">
                      <i className="ri-user-6-line text-xl text-accent/80"></i>
                    </div>
                  </div>
                </RadioGroup>
              </motion.div>
            )}
            
            {step === 4 && !loading && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="max-h-[400px] overflow-y-auto custom-scrollbar pr-2"
              >
                <h3 className="text-xl font-medium mb-4">Your Personalized Meal Plan</h3>
                <div className="mb-4 p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <div className="flex items-center space-x-2 text-sm">
                    <i className="ri-information-line text-primary"></i>
                    <span>
                      <span className="font-medium">{dietaryPreference.charAt(0).toUpperCase() + dietaryPreference.slice(1)}</span> diet with {mealCount} meals per day, optimized for <span className="font-medium">{fitnessGoal.replace('-', ' ')}</span>
                    </span>
                  </div>
                </div>
                
                {mealPlan.map((dayPlan, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.3 }}
                    className="mb-4 p-4 rounded-lg glassmorphism bg-white/5 border border-white/10"
                  >
                    <pre className="whitespace-pre-wrap font-sans text-sm">{dayPlan}</pre>
                  </motion.div>
                ))}
                
                <div className="p-4 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 mt-4">
                  <h4 className="font-medium mb-2">AI Nutritionist Note:</h4>
                  <p className="text-sm opacity-80">
                    This plan has been customized based on your preferences. For optimal results, make sure to stay hydrated (at least 8 glasses of water daily) and adjust portion sizes to match your specific caloric needs.
                  </p>
                </div>
              </motion.div>
            )}
            
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-10"
              >
                <div className="w-20 h-20 relative mb-6">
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
                </div>
                <h3 className="text-xl font-medium mb-2">Generating Your Meal Plan</h3>
                <p className="opacity-70 text-sm text-center max-w-md">
                  Our AI is analyzing your preferences and creating a personalized meal plan optimized for your goals...
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="flex justify-between">
          <Button variant={step === 4 ? "default" : "outline"} onClick={handleBack} className="px-6">
            {step === 4 ? 'Done' : 'Back'}
          </Button>
          
          {step < 4 && (
            <Button variant="gradient" onClick={handleNext} className="px-6">
              {step === 3 ? 'Generate Plan' : 'Next'}
            </Button>
          )}
          
          {step === 4 && (
            <Button variant="outline" onClick={resetAndClose} className="px-6">
              <i className="ri-refresh-line mr-1"></i> New Plan
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MealPlanner;