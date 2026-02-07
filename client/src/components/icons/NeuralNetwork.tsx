import { motion } from 'framer-motion';

interface NeuralNetworkProps {
  className?: string;
  size?: number;
  animate?: boolean;
}

const NeuralNetwork = ({ className = '', size = 40, animate = true }: NeuralNetworkProps) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 50 50"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      animate={animate ? { rotate: 360 } : undefined}
      transition={animate ? { duration: 10, repeat: Infinity, ease: "linear" } : undefined}
    >
      <g>
        <motion.circle 
          cx="10" cy="10" r="2" fill="#6E00FF" 
          animate={animate ? { scale: [1, 1.2, 1] } : undefined}
          transition={animate ? { duration: 2, repeat: Infinity, delay: 0 } : undefined}
        />
        <motion.circle 
          cx="10" cy="25" r="2" fill="#00D8FF" 
          animate={animate ? { scale: [1, 1.2, 1] } : undefined}
          transition={animate ? { duration: 2, repeat: Infinity, delay: 0.2 } : undefined}
        />
        <motion.circle 
          cx="10" cy="40" r="2" fill="#FF36B9" 
          animate={animate ? { scale: [1, 1.2, 1] } : undefined}
          transition={animate ? { duration: 2, repeat: Infinity, delay: 0.4 } : undefined}
        />
        
        <motion.circle 
          cx="25" cy="10" r="2" fill="#6E00FF" 
          animate={animate ? { scale: [1, 1.2, 1] } : undefined}
          transition={animate ? { duration: 2, repeat: Infinity, delay: 0.6 } : undefined}
        />
        <motion.circle 
          cx="25" cy="25" r="2" fill="#00D8FF" 
          animate={animate ? { scale: [1, 1.2, 1] } : undefined}
          transition={animate ? { duration: 2, repeat: Infinity, delay: 0.8 } : undefined}
        />
        <motion.circle 
          cx="25" cy="40" r="2" fill="#FF36B9" 
          animate={animate ? { scale: [1, 1.2, 1] } : undefined}
          transition={animate ? { duration: 2, repeat: Infinity, delay: 1.0 } : undefined}
        />
        
        <motion.circle 
          cx="40" cy="25" r="2" fill="#6E00FF" 
          animate={animate ? { scale: [1, 1.2, 1] } : undefined}
          transition={animate ? { duration: 2, repeat: Infinity, delay: 1.2 } : undefined}
        />
        
        <motion.line 
          x1="10" y1="10" x2="25" y2="10" stroke="#6E00FF" strokeWidth=".5" 
          animate={animate ? { opacity: [0.3, 1, 0.3] } : undefined}
          transition={animate ? { duration: 1.5, repeat: Infinity } : undefined}
        />
        <motion.line 
          x1="10" y1="10" x2="25" y2="25" stroke="#6E00FF" strokeWidth=".5" 
          animate={animate ? { opacity: [0.3, 1, 0.3] } : undefined}
          transition={animate ? { duration: 1.5, repeat: Infinity, delay: 0.1 } : undefined}
        />
        <motion.line 
          x1="10" y1="25" x2="25" y2="10" stroke="#00D8FF" strokeWidth=".5" 
          animate={animate ? { opacity: [0.3, 1, 0.3] } : undefined}
          transition={animate ? { duration: 1.5, repeat: Infinity, delay: 0.2 } : undefined}
        />
        <motion.line 
          x1="10" y1="25" x2="25" y2="25" stroke="#00D8FF" strokeWidth=".5" 
          animate={animate ? { opacity: [0.3, 1, 0.3] } : undefined}
          transition={animate ? { duration: 1.5, repeat: Infinity, delay: 0.3 } : undefined}
        />
        <motion.line 
          x1="10" y1="25" x2="25" y2="40" stroke="#00D8FF" strokeWidth=".5" 
          animate={animate ? { opacity: [0.3, 1, 0.3] } : undefined}
          transition={animate ? { duration: 1.5, repeat: Infinity, delay: 0.4 } : undefined}
        />
        <motion.line 
          x1="10" y1="40" x2="25" y2="25" stroke="#FF36B9" strokeWidth=".5" 
          animate={animate ? { opacity: [0.3, 1, 0.3] } : undefined}
          transition={animate ? { duration: 1.5, repeat: Infinity, delay: 0.5 } : undefined}
        />
        <motion.line 
          x1="10" y1="40" x2="25" y2="40" stroke="#FF36B9" strokeWidth=".5" 
          animate={animate ? { opacity: [0.3, 1, 0.3] } : undefined}
          transition={animate ? { duration: 1.5, repeat: Infinity, delay: 0.6 } : undefined}
        />
        
        <motion.line 
          x1="25" y1="10" x2="40" y2="25" stroke="#6E00FF" strokeWidth=".5" 
          animate={animate ? { opacity: [0.3, 1, 0.3] } : undefined}
          transition={animate ? { duration: 1.5, repeat: Infinity, delay: 0.7 } : undefined}
        />
        <motion.line 
          x1="25" y1="25" x2="40" y2="25" stroke="#00D8FF" strokeWidth=".5" 
          animate={animate ? { opacity: [0.3, 1, 0.3] } : undefined}
          transition={animate ? { duration: 1.5, repeat: Infinity, delay: 0.8 } : undefined}
        />
        <motion.line 
          x1="25" y1="40" x2="40" y2="25" stroke="#FF36B9" strokeWidth=".5" 
          animate={animate ? { opacity: [0.3, 1, 0.3] } : undefined}
          transition={animate ? { duration: 1.5, repeat: Infinity, delay: 0.9 } : undefined}
        />
      </g>
    </motion.svg>
  );
};

export default NeuralNetwork;
