import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { fadeUp } from '@/lib/animations';

interface PricingFeature {
  included: boolean;
  text: string;
}

interface PricingCardProps {
  title: string;
  subtitle: string;
  price: number;
  period: string;
  features: PricingFeature[];
  ctaText: string;
  ctaLink: string;
  highlighted?: boolean;
  popularLabel?: string;
  variant?: 'primary' | 'secondary' | 'accent';
  delay?: number;
}

const PricingCard = ({
  title,
  subtitle,
  price,
  period,
  features,
  ctaText,
  ctaLink,
  highlighted = false,
  popularLabel,
  variant = 'primary',
  delay = 0
}: PricingCardProps) => {
  
  const buttonVariants = {
    primary: highlighted ? 'gradient' : 'glass',
    secondary: highlighted ? 'secondary' : 'glass',
    accent: highlighted ? 'accent' : 'glass'
  };
  
  const buttonClasses = {
    primary: highlighted ? '' : 'border-primary/30 text-primary hover:bg-primary/10',
    secondary: highlighted ? '' : 'border-secondary/30 text-secondary hover:bg-secondary/10',
    accent: highlighted ? '' : 'border-accent/30 text-accent hover:bg-accent/10'
  };

  return (
    <motion.div 
      className={`glassmorphism bg-white/5 dark:bg-dark/30 rounded-xl overflow-hidden border ${
        highlighted ? `border-${variant}` : 'border-white/10'
      } shadow-xl transition-all duration-300 card-3d ${
        highlighted ? 'scale-105 relative' : ''
      }`}
      variants={fadeUp}
      transition={{ duration: 0.5, delay: delay }}
    >
      {popularLabel && highlighted && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium">
          {popularLabel}
        </div>
      )}
      
      <div className="p-6">
        <h3 className="font-orbitron font-semibold text-xl mb-2">{title}</h3>
        <p className="opacity-70 text-sm mb-4">{subtitle}</p>
        
        <div className="flex items-end mb-6">
          <span className="text-3xl font-bold">${price}</span>
          <span className="opacity-70 ml-2">/{period}</span>
        </div>
        
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className={`flex items-start ${!feature.included ? 'opacity-50' : ''}`}>
              {feature.included ? (
                <i className="ri-check-line text-green-500 mt-1 mr-2"></i>
              ) : (
                <i className="ri-close-line text-red-500 mt-1 mr-2"></i>
              )}
              <span>{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="p-6 bg-white/5">
        <Link href={ctaLink}>
          <Button 
            variant={buttonVariants[variant] as any} 
            className={`w-full ${buttonClasses[variant]}`}
          >
            {ctaText}
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default PricingCard;
