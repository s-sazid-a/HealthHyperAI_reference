import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Star, Video, MessageSquare, Clock, Users, Award, BookOpen } from 'lucide-react';

interface ExpertConsultationsProps {
  isOpen: boolean;
  onClose: () => void;
}

// Expert profile data with specializations
const experts = [
  {
    id: 1,
    name: 'Dr. Elena Reyes',
    title: 'Medical Director, Nutritional Medicine',
    specialties: ['Clinical Nutrition', 'Preventive Medicine', 'Weight Management'],
    bio: 'Board-certified physician with 15+ years focusing on integrative nutrition and metabolic health optimization. Pioneered research on gut microbiome influence on hormonal balance.',
    image: '/assets/expert-1.jpg',
    avatarFallback: 'ER',
    rating: 4.9,
    reviews: 127,
    availability: 'Next Available: Tomorrow, 2:30 PM',
    education: 'Stanford Medical School | Harvard Fellowship',
    expertise: 'Specializes in nutrition protocols for autoimmune conditions and hormonal optimization',
    consultationFee: '$185',
    backgroundColor: 'from-blue-500/10 to-purple-500/10'
  },
  {
    id: 2,
    name: 'Lucas Zhang, MS, RD',
    title: 'Lead Dietitian, Performance Nutrition',
    specialties: ['Sports Nutrition', 'Meal Planning', 'Supplement Optimization'],
    bio: 'Certified sports nutritionist who has worked with Olympic athletes and professional sports teams. Expert in creating personalized nutrition plans for peak athletic performance.',
    image: '/assets/expert-2.jpg',
    avatarFallback: 'LZ',
    rating: 4.8,
    reviews: 98,
    availability: 'Next Available: Today, 5:15 PM',
    education: 'Cornell University | IOC Sports Nutrition Certification',
    expertise: 'Performance optimization for endurance athletes and strength training nutrition protocols',
    consultationFee: '$125',
    backgroundColor: 'from-emerald-500/10 to-cyan-500/10'
  },
  {
    id: 3,
    name: 'Dr. Maya Johnson',
    title: 'Chief Medical Officer, Metabolic Health',
    specialties: ['Functional Medicine', 'Hormonal Health', 'Nutrigenomics'],
    bio: 'Leading researcher in personalized medicine based on genetic profiles. Combines cutting-edge science with practical lifestyle interventions for chronic disease prevention.',
    image: '/assets/expert-3.jpg',
    avatarFallback: 'MJ',
    rating: 4.95,
    reviews: 156,
    availability: 'Next Available: Friday, 10:00 AM',
    education: 'Johns Hopkins Medical School | Mayo Clinic Fellowship',
    expertise: 'Specialized in treating complex metabolic disorders through personalized nutrition',
    consultationFee: '$210',
    backgroundColor: 'from-amber-500/10 to-pink-500/10'
  },
  {
    id: 4,
    name: 'Carlos Mendez, PhD',
    title: 'Director of Health Psychology',
    specialties: ['Behavioral Nutrition', 'Habit Formation', 'Emotional Eating'],
    bio: 'Health psychologist specializing in the mind-body connection for sustainable dietary changes. Developed innovative approaches to overcoming emotional eating patterns.',
    image: '/assets/expert-4.jpg',
    avatarFallback: 'CM',
    rating: 4.7,
    reviews: 84,
    availability: 'Next Available: Thursday, 1:45 PM',
    education: 'UCLA Psychology | UCSF Behavioral Medicine',
    expertise: 'Expert in habit change psychology and mindful eating techniques',
    consultationFee: '$150',
    backgroundColor: 'from-indigo-500/10 to-purple-500/10'
  },
  {
    id: 5,
    name: 'Dr. Sophia Li, PhD',
    title: 'Advanced Biometric Analysis Specialist',
    specialties: ['AI Health Integration', 'Longevity Medicine', 'Biomarker Analysis'],
    bio: 'Pioneer in AI-driven health diagnostics and personalized longevity protocols. Leading researcher in predictive health modeling using advanced biometric data analysis.',
    image: '/assets/expert-5.jpg',
    avatarFallback: 'SL',
    rating: 4.9,
    reviews: 112,
    availability: 'Next Available: Monday, 9:30 AM',
    education: 'MIT Computational Biology | Stanford Longevity Institute',
    expertise: 'Specializes in AI-assisted metabolic optimization and longevity protocols based on personal biomarkers',
    consultationFee: '$225',
    backgroundColor: 'from-violet-500/10 to-fuchsia-500/10'
  },
  {
    id: 6,
    name: 'Dr. Julian Patel, MD',
    title: 'Head of Integrative Medicine',
    specialties: ['Holistic Health', 'Eastern Medicine Integration', 'Anti-Inflammatory Nutrition'],
    bio: 'Double board-certified physician bridging conventional and holistic approaches to health. Specializes in treating chronic conditions through integrated nutritional and lifestyle protocols.',
    image: '/assets/expert-6.jpg',
    avatarFallback: 'JP',
    rating: 4.85,
    reviews: 139,
    availability: 'Next Available: Wednesday, 11:15 AM',
    education: 'University of Pennsylvania Medical School | Fellowship in Integrative Medicine',
    expertise: 'Expert in combining evidence-based Western medicine with traditional Eastern practices for comprehensive healing',
    consultationFee: '$195',
    backgroundColor: 'from-cyan-500/10 to-blue-500/10'
  }
];

const ExpertConsultations = ({ isOpen, onClose }: ExpertConsultationsProps) => {
  const [activeExpertId, setActiveExpertId] = useState<number | null>(null);
  
  const activeExpert = experts.find(expert => expert.id === activeExpertId);
  
  const handleExpertClick = (id: number) => {
    setActiveExpertId(id);
  };
  
  const handleBackClick = () => {
    setActiveExpertId(null);
  };
  
  const renderExpertsGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {experts.map((expert) => (
        <motion.div 
          key={expert.id}
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.1 * expert.id }}
        >
          <Card 
            className={`glassmorphism bg-gradient-to-br ${expert.backgroundColor} hover:shadow-xl transition-all duration-300 cursor-pointer`}
            onClick={() => handleExpertClick(expert.id)}
          >
            <CardHeader className="pb-2 flex flex-row items-start gap-4">
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-white/30 shadow-lg relative">
                <div className="w-full h-full bg-gradient-to-br from-primary/40 to-secondary/40 flex items-center justify-center text-xl font-bold absolute top-0 left-0 z-0">
                  {expert.avatarFallback}
                </div>
                <img 
                  src={expert.image} 
                  alt={expert.name} 
                  className="w-full h-full object-cover relative z-10"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.style.display = "none";
                  }}
                />
              </div>
              
              <div className="flex-1">
                <CardTitle className="font-orbitron">{expert.name}</CardTitle>
                <p className="text-sm text-gray-400">{expert.title}</p>
                <div className="flex items-center mt-1">
                  <Star className="w-4 h-4 text-yellow-400 mr-1" />
                  <span className="text-sm">{expert.rating}</span>
                  <span className="text-xs text-gray-400 ml-1">({expert.reviews} reviews)</span>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <p className="text-sm mb-3 line-clamp-2">{expert.bio}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {expert.specialties.map((specialty, index) => (
                  <Badge key={index} variant="outline" className="bg-white/5">{specialty}</Badge>
                ))}
              </div>
              <p className="text-xs flex items-center text-gray-400 mt-2">
                <Calendar className="w-3 h-3 mr-1" />
                {expert.availability}
              </p>
            </CardContent>
            
            <CardFooter className="pt-0">
              <Button variant="ghost" size="sm" className="text-primary w-full">
                View Full Profile
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
    </div>
  );
  
  const renderExpertDetail = () => {
    if (!activeExpert) return null;
    
    return (
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3">
          <Card className="glassmorphism bg-gradient-to-br from-primary/10 to-secondary/10 shadow-lg">
            <CardHeader className="flex flex-col items-center text-center pb-2">
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/30 shadow-lg mb-4 relative">
                <div className="w-full h-full bg-gradient-to-br from-primary/40 to-secondary/40 flex items-center justify-center text-3xl font-bold absolute top-0 left-0 z-0">
                  {activeExpert.avatarFallback}
                </div>
                <img 
                  src={activeExpert.image} 
                  alt={activeExpert.name} 
                  className="w-full h-full object-cover relative z-10"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.style.display = "none";
                  }}
                />
              </div>
              <CardTitle className="font-orbitron">{activeExpert.name}</CardTitle>
              <p className="text-sm text-gray-400">{activeExpert.title}</p>
              <div className="flex items-center mt-2">
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <span className="text-sm">{activeExpert.rating}</span>
                <span className="text-xs text-gray-400 ml-1">({activeExpert.reviews} reviews)</span>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold mb-2">Credentials</h4>
                <p className="text-xs text-gray-400">{activeExpert.education}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold mb-2">Availability</h4>
                <p className="text-xs text-gray-400 flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {activeExpert.availability}
                </p>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold mb-2">Consultation Fee</h4>
                <p className="text-sm font-bold">{activeExpert.consultationFee} <span className="text-xs font-normal text-gray-400">per session</span></p>
              </div>
              
              <div className="pt-2 flex flex-col gap-2">
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Consultation
                </Button>
                <Button variant="outline" className="w-full border-white/10">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="md:w-2/3">
          <Card className="glassmorphism bg-white/5 shadow-lg h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-orbitron">About {activeExpert.name}</CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold mb-2 flex items-center">
                  <Award className="w-4 h-4 mr-2 text-primary" />
                  Professional Experience
                </h4>
                <p className="text-sm">{activeExpert.bio}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold mb-2 flex items-center">
                  <BookOpen className="w-4 h-4 mr-2 text-primary" />
                  Areas of Expertise
                </h4>
                <p className="text-sm">{activeExpert.expertise}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {activeExpert.specialties.map((specialty, index) => (
                    <Badge key={index} variant="outline" className="bg-white/5">{specialty}</Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold mb-2 flex items-center">
                  <Users className="w-4 h-4 mr-2 text-primary" />
                  Consultation Types
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                  <Card className="glassmorphism bg-white/5 border-white/10">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                          <Video className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h5 className="font-medium">Video Consultation</h5>
                          <p className="text-xs text-gray-400">45-minute session</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="glassmorphism bg-white/5 border-white/10">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-secondary" />
                        </div>
                        <div>
                          <h5 className="font-medium">Chat Consultation</h5>
                          <p className="text-xs text-gray-400">Ongoing support</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
            
            <CardFooter className="pt-0">
              <Button variant="ghost" size="sm" className="gap-2" onClick={handleBackClick}>
                <span>Back to all experts</span>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-auto">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-2xl font-orbitron">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Expert Consultations
            </span>
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Connect with certified nutritionists, doctors, and health coaches for personalized guidance and support
          </DialogDescription>
        </DialogHeader>
        
        {activeExpertId ? renderExpertDetail() : renderExpertsGrid()}
      </DialogContent>
    </Dialog>
  );
};

export default ExpertConsultations;