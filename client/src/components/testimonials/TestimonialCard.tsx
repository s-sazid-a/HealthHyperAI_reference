import { motion } from 'framer-motion';
import { fadeUp } from '@/lib/animations';

interface TestimonialCardProps {
  name: string;
  image: string;
  quote: string;
  achievement: string;
  delay?: number;
}

const TestimonialCard = ({ name, image, quote, achievement, delay = 0 }: TestimonialCardProps) => {
  return (
    <motion.div 
      className="glassmorphism bg-white/5 dark:bg-dark/30 rounded-xl p-6 border border-white/10 shadow-xl transition-all duration-300 card-3d"
      variants={fadeUp}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 rounded-full overflow-hidden mr-3 bg-gradient-to-br from-primary/50 to-secondary/50 flex items-center justify-center">
          <i className="ri-user-line text-white text-xl"></i>
        </div>
        <div>
          <h4 className="font-medium">{name}</h4>
          <div className="flex">
            <i className="ri-star-fill text-yellow-400 text-sm"></i>
            <i className="ri-star-fill text-yellow-400 text-sm"></i>
            <i className="ri-star-fill text-yellow-400 text-sm"></i>
            <i className="ri-star-fill text-yellow-400 text-sm"></i>
            <i className="ri-star-fill text-yellow-400 text-sm"></i>
          </div>
        </div>
      </div>
      
      <p className="opacity-90 mb-4">
        "{quote}"
      </p>
      
      <div className="flex items-center justify-between">
        <span className="text-xs opacity-70">{achievement}</span>
        <div className="flex space-x-1">
          <div className="w-2 h-2 rounded-full bg-primary"></div>
          <div className="w-2 h-2 rounded-full bg-secondary"></div>
          <div className="w-2 h-2 rounded-full bg-accent"></div>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
