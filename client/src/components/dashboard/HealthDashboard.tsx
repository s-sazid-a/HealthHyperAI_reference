import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, scaleUp } from '@/lib/animations';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, Area, AreaChart, ReferenceLine } from 'recharts';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Activity, Heart, Utensils, Dumbbell, Calendar, TrendingUp, 
  Zap, Flame, Coffee, Battery, BarChart2, PieChart as PieChartIcon,
  ArrowRight, ArrowUp, ArrowDown, Award, Target, Camera, Scan, Search, Plus,
  MoreHorizontal
} from 'lucide-react';
import BarcodeScanner from '@/components/scanner/BarcodeScanner';
import FoodRecognition from '@/components/scanner/FoodRecognition';

interface HealthDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

// Demo data for health metrics
const calorieData = [
  { day: 'Mon', intake: 2100, burned: 2300, goal: 2000 },
  { day: 'Tue', intake: 1950, burned: 2100, goal: 2000 },
  { day: 'Wed', intake: 2200, burned: 2000, goal: 2000 },
  { day: 'Thu', intake: 1800, burned: 2200, goal: 2000 },
  { day: 'Fri', intake: 2300, burned: 2400, goal: 2000 },
  { day: 'Sat', intake: 2500, burned: 2200, goal: 2000 },
  { day: 'Sun', intake: 1900, burned: 1800, goal: 2000 },
];

const macroData = [
  { name: 'Protein', value: 85, goal: 100, unit: 'g' },
  { name: 'Carbs', value: 210, goal: 250, unit: 'g' },
  { name: 'Fat', value: 60, goal: 65, unit: 'g' },
  { name: 'Fiber', value: 22, goal: 30, unit: 'g' },
];

const nutrientData = [
  { name: 'Vitamin A', value: 85 },
  { name: 'Vitamin C', value: 92 },
  { name: 'Calcium', value: 70 },
  { name: 'Iron', value: 65 },
  { name: 'Vitamin D', value: 55 },
  { name: 'Potassium', value: 75 },
];

const sleepData = [
  { day: 'Mon', hours: 7.2, quality: 85 },
  { day: 'Tue', hours: 6.8, quality: 70 },
  { day: 'Wed', hours: 7.5, quality: 90 },
  { day: 'Thu', hours: 8.1, quality: 95 },
  { day: 'Fri', hours: 6.5, quality: 65 },
  { day: 'Sat', hours: 8.5, quality: 90 },
  { day: 'Sun', hours: 7.9, quality: 85 },
];

const activityData = [
  { day: 'Mon', steps: 8500, cardio: 25, strength: 30 },
  { day: 'Tue', steps: 10200, cardio: 45, strength: 0 },
  { day: 'Wed', steps: 7800, cardio: 0, strength: 45 },
  { day: 'Thu', steps: 9300, cardio: 35, strength: 20 },
  { day: 'Fri', steps: 11500, cardio: 40, strength: 0 },
  { day: 'Sat', steps: 6500, cardio: 60, strength: 50 },
  { day: 'Sun', steps: 4200, cardio: 0, strength: 0 },
];

const COLORS = ['#FF4D4D', '#4D79FF', '#4DFFA6', '#FFD74D', '#A64DFF'];

const HealthDashboard = ({ isOpen, onClose }: HealthDashboardProps) => {
  const [activeTab, setActiveTab] = useState('nutrition');
  const [foodLogOpen, setFoodLogOpen] = useState(false);
  
  const calculateCalorieBalance = () => {
    const today = calorieData[calorieData.length - 1];
    return today.burned - today.intake;
  };

  const getProgressColor = (value: number, goal: number) => {
    const percentage = (value / goal) * 100;
    if (percentage >= 90) return 'bg-green-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const renderNutritionTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Calorie Overview Card */}
      <Card className="col-span-1 md:col-span-2 glassmorphism bg-white/5 shadow-lg border-white/10">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg font-orbitron flex items-center">
              <Flame className="mr-2 h-5 w-5 text-primary" />
              Calorie Balance
            </CardTitle>
            <Badge variant={calculateCalorieBalance() > 0 ? "outline" : "destructive"} className="p-1 px-2 bg-green-500/20 text-green-400">
              {calculateCalorieBalance() > 0 ? (
                <span className="flex items-center"><ArrowDown className="h-3 w-3 mr-1" /> Deficit</span>
              ) : (
                <span className="flex items-center"><ArrowUp className="h-3 w-3 mr-1" /> Surplus</span>
              )}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={calorieData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIntake" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF4D4D" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#FF4D4D" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorBurned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4D79FF" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#4D79FF" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="day" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(23, 23, 23, 0.9)', 
                  borderColor: 'rgba(255, 255, 255, 0.1)', 
                  color: '#fff' 
                }} 
              />
              <Legend />
              <Area type="monotone" dataKey="intake" stroke="#FF4D4D" fillOpacity={1} fill="url(#colorIntake)" name="Calories In" />
              <Area type="monotone" dataKey="burned" stroke="#4D79FF" fillOpacity={1} fill="url(#colorBurned)" name="Calories Out" />
              <Line type="monotone" dataKey="goal" stroke="#A64DFF" strokeWidth={2} dot={false} name="Calorie Goal" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
        <CardFooter className="flex justify-between text-sm">
          <div className="flex items-center">
            <span className="font-bold mr-1">Week Average:</span> 
            <Badge variant="outline" className="ml-1 bg-white/5">
              {Math.round(calorieData.reduce((acc, day) => acc + day.intake, 0) / calorieData.length)} cal in
            </Badge>
            <Badge variant="outline" className="ml-1 bg-white/5">
              {Math.round(calorieData.reduce((acc, day) => acc + day.burned, 0) / calorieData.length)} cal out
            </Badge>
          </div>
          <Button variant="ghost" size="sm" className="text-primary" onClick={() => setFoodLogOpen(true)}>
            Food Log
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
      
      {/* Macronutrients Card */}
      <Card className="glassmorphism bg-white/5 shadow-lg border-white/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-orbitron flex items-center">
            <PieChartIcon className="mr-2 h-5 w-5 text-primary" />
            Macronutrients
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}g`}
                  labelLine={false}
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value, name) => [`${value}g`, name]}
                  contentStyle={{ 
                    backgroundColor: 'rgba(23, 23, 23, 0.9)', 
                    borderColor: 'rgba(255, 255, 255, 0.1)', 
                    color: '#fff' 
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-3">
            {macroData.map((macro, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                    {macro.name}
                  </span>
                  <span>{macro.value}/{macro.goal} {macro.unit}</span>
                </div>
                <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${getProgressColor(macro.value, macro.goal)}`} 
                    style={{ width: `${Math.min(100, (macro.value / macro.goal) * 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Vitamins & Minerals Card */}
      <Card className="glassmorphism bg-white/5 shadow-lg border-white/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-orbitron flex items-center">
            <Zap className="mr-2 h-5 w-5 text-primary" />
            Vitamins & Minerals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart
              layout="vertical"
              data={nutrientData}
              margin={{ top: 5, right: 30, left: 50, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis type="number" domain={[0, 100]} stroke="#888" />
              <YAxis dataKey="name" type="category" stroke="#888" />
              <Tooltip
                formatter={(value) => [`${value}%`, 'Daily Value']}
                contentStyle={{ 
                  backgroundColor: 'rgba(23, 23, 23, 0.9)', 
                  borderColor: 'rgba(255, 255, 255, 0.1)', 
                  color: '#fff' 
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {nutrientData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
              <ReferenceLine x={100} stroke="#A64DFF" label="100%" strokeDasharray="3 3" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );

  const renderActivityTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Steps & Activity Overview */}
      <Card className="col-span-1 md:col-span-2 glassmorphism bg-white/5 shadow-lg border-white/10">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg font-orbitron flex items-center">
              <Activity className="mr-2 h-5 w-5 text-primary" />
              Weekly Activity Overview
            </CardTitle>
            <Badge variant="outline" className="bg-white/5">
              {activityData.reduce((acc, day) => acc + day.steps, 0).toLocaleString()} steps this week
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="day" stroke="#888" />
              <YAxis yAxisId="left" orientation="left" stroke="#888" />
              <YAxis yAxisId="right" orientation="right" stroke="#888" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(23, 23, 23, 0.9)', 
                  borderColor: 'rgba(255, 255, 255, 0.1)', 
                  color: '#fff' 
                }} 
              />
              <Legend />
              <Bar yAxisId="left" dataKey="steps" fill="#4D79FF" name="Steps" />
              <Bar yAxisId="right" dataKey="cardio" stackId="a" fill="#FF4D4D" name="Cardio (min)" />
              <Bar yAxisId="right" dataKey="strength" stackId="a" fill="#4DFFA6" name="Strength (min)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
        <CardFooter className="flex justify-between text-sm">
          <div className="flex items-center">
            <span className="font-bold mr-1">Daily Average:</span>
            <Badge variant="outline" className="ml-1 bg-white/5">
              {Math.round(activityData.reduce((acc, day) => acc + day.steps, 0) / activityData.length)} steps
            </Badge>
            <Badge variant="outline" className="ml-1 bg-white/5">
              {Math.round(activityData.reduce((acc, day) => acc + day.cardio, 0) / activityData.length)} min cardio
            </Badge>
            <Badge variant="outline" className="ml-1 bg-white/5">
              {Math.round(activityData.reduce((acc, day) => acc + day.strength, 0) / activityData.length)} min strength
            </Badge>
          </div>
          <Button variant="ghost" size="sm" className="text-primary">
            Activity Log
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
      
      {/* Sleep Quality Card */}
      <Card className="glassmorphism bg-white/5 shadow-lg border-white/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-orbitron flex items-center">
            <Activity className="mr-2 h-5 w-5 text-primary" />
            Sleep Quality
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart
              data={sleepData}
              margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="day" stroke="#888" />
              <YAxis yAxisId="left" stroke="#FF4D4D" />
              <YAxis yAxisId="right" orientation="right" stroke="#4D79FF" />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: 'rgba(23, 23, 23, 0.9)', 
                  borderColor: 'rgba(255, 255, 255, 0.1)', 
                  color: '#fff' 
                }}
              />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="hours" stroke="#FF4D4D" strokeWidth={2} activeDot={{ r: 8 }} name="Hours" />
              <Line yAxisId="right" type="monotone" dataKey="quality" stroke="#4D79FF" strokeWidth={2} name="Quality %" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Average Sleep</p>
              <h4 className="text-2xl font-bold">{(sleepData.reduce((acc, day) => acc + day.hours, 0) / sleepData.length).toFixed(1)} hrs</h4>
            </div>
            <div>
              <p className="text-sm font-medium">Average Quality</p>
              <h4 className="text-2xl font-bold">{Math.round(sleepData.reduce((acc, day) => acc + day.quality, 0) / sleepData.length)}%</h4>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Personalized Recommendations */}
      <Card className="glassmorphism bg-white/5 shadow-lg border-white/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-orbitron flex items-center">
            <Award className="mr-2 h-5 w-5 text-primary" />
            AI Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start p-3 glassmorphism bg-gradient-to-r from-primary/10 to-transparent rounded-lg">
              <div className="rounded-full bg-primary/20 p-2 mr-3">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Consider adding more protein to your diet</p>
                <p className="text-sm opacity-70">You're consistently under your protein target for your fitness goals.</p>
              </div>
            </div>
            
            <div className="flex items-start p-3 glassmorphism bg-gradient-to-r from-yellow-500/10 to-transparent rounded-lg">
              <div className="rounded-full bg-yellow-500/20 p-2 mr-3">
                <Coffee className="h-5 w-5 text-yellow-500" />
              </div>
              <div>
                <p className="font-medium">Hydration alert</p>
                <p className="text-sm opacity-70">Your logged water intake is below the recommended amount for optimal performance.</p>
              </div>
            </div>
            
            <div className="flex items-start p-3 glassmorphism bg-gradient-to-r from-green-500/10 to-transparent rounded-lg">
              <div className="rounded-full bg-green-500/20 p-2 mr-3">
                <Battery className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="font-medium">Improve sleep consistency</p>
                <p className="text-sm opacity-70">Your sleep schedule varies by more than 2 hours between weekdays and weekends.</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDialogContent = () => (
    <div className="bg-black/50 backdrop-blur-xl rounded-lg shadow-2xl border border-white/10">
      <DialogHeader className="pb-2">
        <DialogTitle className="text-2xl font-orbitron">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Health & Nutrition Dashboard
          </span>
        </DialogTitle>
        <DialogDescription className="text-gray-400">
          Your personalized health analytics and insights powered by AI
        </DialogDescription>
      </DialogHeader>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="p-4">
        <TabsList className="grid grid-cols-2 mb-6">
          <TabsTrigger value="nutrition" className="flex items-center">
            <Utensils className="mr-2 h-4 w-4" />
            Nutrition
          </TabsTrigger>
          <TabsTrigger value="activity" className="flex items-center">
            <Dumbbell className="mr-2 h-4 w-4" />
            Activity
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="nutrition">
          {renderNutritionTab()}
        </TabsContent>
        
        <TabsContent value="activity">
          {renderActivityTab()}
        </TabsContent>
      </Tabs>
    </div>
  );

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-auto p-0">
          {renderDialogContent()}
        </DialogContent>
      </Dialog>

      {/* Food Log Dialog with Scanner */}
      <Dialog open={foodLogOpen} onOpenChange={setFoodLogOpen}>
        <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-auto p-0">
          <div className="bg-black/50 backdrop-blur-xl rounded-lg shadow-2xl border border-white/10">
            <DialogHeader className="p-6 pb-2">
              <DialogTitle className="text-2xl font-orbitron">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  Food Scanner & Log
                </span>
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Track your meals and scan foods for instant nutritional information
              </DialogDescription>
            </DialogHeader>
            
            <div className="p-6 pt-0">
              <Tabs defaultValue="log" className="w-full">
                <TabsList className="grid grid-cols-3 mb-6">
                  <TabsTrigger value="log" className="flex items-center">
                    <Utensils className="mr-2 h-4 w-4" />
                    Food Log
                  </TabsTrigger>
                  <TabsTrigger value="barcode" className="flex items-center">
                    <Scan className="mr-2 h-4 w-4" />
                    Barcode Scanner
                  </TabsTrigger>
                  <TabsTrigger value="camera" className="flex items-center">
                    <Camera className="mr-2 h-4 w-4" />
                    Food Recognition
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="log" className="p-1">
                  <div className="mb-4 flex justify-between items-center">
                    <h3 className="text-lg font-medium">Recent Food Entries</h3>
                    <Button variant="default" size="sm" className="gap-1">
                      <Plus className="h-4 w-4" /> Add Food
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {/* Example Food Entries */}
                    {[
                      { time: '7:30 AM', name: 'Greek Yogurt with Berries', calories: 220, protein: 18, carbs: 24, fat: 8 },
                      { time: '12:15 PM', name: 'Grilled Chicken Salad', calories: 380, protein: 32, carbs: 18, fat: 14 },
                      { time: '3:45 PM', name: 'Protein Bar', calories: 210, protein: 15, carbs: 22, fat: 7 },
                      { time: '7:00 PM', name: 'Salmon with Vegetables', calories: 440, protein: 38, carbs: 12, fat: 22 }
                    ].map((meal, index) => (
                      <div key={index} className="glassmorphism bg-white/5 rounded-lg p-4 flex justify-between items-center">
                        <div>
                          <div className="flex items-center">
                            <Badge variant="outline" className="mr-3 bg-white/10">{meal.time}</Badge>
                            <h4 className="font-medium">{meal.name}</h4>
                          </div>
                          <div className="flex mt-1 space-x-4 text-sm opacity-70">
                            <span>{meal.calories} cal</span>
                            <span>{meal.protein}g protein</span>
                            <span>{meal.carbs}g carbs</span>
                            <span>{meal.fat}g fat</span>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-800">
                    <h3 className="text-lg font-medium mb-3">Today's Nutrition Summary</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="glassmorphism bg-white/5 rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-primary">1,250</div>
                        <div className="text-sm opacity-70">calories</div>
                      </div>
                      <div className="glassmorphism bg-white/5 rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-blue-400">103g</div>
                        <div className="text-sm opacity-70">protein</div>
                      </div>
                      <div className="glassmorphism bg-white/5 rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-green-400">76g</div>
                        <div className="text-sm opacity-70">carbs</div>
                      </div>
                      <div className="glassmorphism bg-white/5 rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-yellow-400">51g</div>
                        <div className="text-sm opacity-70">fat</div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="barcode" className="p-1">
                  <BarcodeScanner />
                </TabsContent>
                
                <TabsContent value="camera" className="p-1">
                  <FoodRecognition />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default HealthDashboard;