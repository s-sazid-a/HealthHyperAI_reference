import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { fadeUp } from '@/lib/animations';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  link: string;
  linkText: string;
  iconColor: 'primary' | 'secondary' | 'accent';
  delay?: number;
  onClick?: () => void;
}

const FeatureCard = ({ 
  icon, 
  title, 
  description, 
  link, 
  linkText, 
  iconColor = 'primary',
  delay = 0,
  onClick
}: FeatureCardProps) => {
  const colorClasses = {
    primary: {
      bg: 'bg-primary/10',
      text: 'text-primary',
      shadow: 'hover:shadow-primary/10'
    },
    secondary: {
      bg: 'bg-secondary/10',
      text: 'text-secondary',
      shadow: 'hover:shadow-secondary/10'
    },
    accent: {
      bg: 'bg-accent/10',
      text: 'text-accent',
      shadow: 'hover:shadow-accent/10'
    }
  };

  return (
    <motion.div 
      className={`glassmorphism bg-white/5 dark:bg-dark/30 rounded-xl p-6 border border-white/10 shadow-xl ${colorClasses[iconColor].shadow} transition-all duration-300 card-3d`}
      variants={fadeUp}
      transition={{ duration: 0.5, delay: delay }}
    >
      <div className={`w-14 h-14 rounded-full ${colorClasses[iconColor].bg} flex items-center justify-center mb-5`}>
        <i className={`${icon} text-2xl ${colorClasses[iconColor].text}`}></i>
      </div>
      <h3 className="text-xl font-orbitron font-semibold mb-3">{title}</h3>
      <p className="opacity-80 mb-5">
        {description}
      </p>
      {onClick ? (
        <button 
          onClick={onClick} 
          className={`inline-flex items-center ${colorClasses[iconColor].text} hover:underline border-none bg-transparent cursor-pointer p-0`}
        >
          <span>{linkText}</span>
          <i className="ri-arrow-right-line ml-1"></i>
        </button>
      ) : (
        <Link 
          href={link} 
          className={`inline-flex items-center ${colorClasses[iconColor].text} hover:underline`}
        >
          <span>{linkText}</span>
          <i className="ri-arrow-right-line ml-1"></i>
        </Link>
      )}
    </motion.div>
  );
};

export default FeatureCard;
