import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const MouseFollower = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Update cursor position immediately
      setCursorPosition({ x: e.clientX, y: e.clientY });
      
      // Update follower position with a delay
      setTimeout(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      }, 100);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* Mouse follower - larger, delayed circle */}
      <motion.div
        className="fixed w-8 h-8 rounded-full border border-white/10 pointer-events-none z-[9999]"
        style={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          backgroundColor: 'rgba(255, 255, 255, 0.01)'
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 120,
          mass: 0.5
        }}
      />
      
      {/* Cursor - smaller, immediate circle */}
      <motion.div
        className="fixed w-3 h-3 rounded-full bg-white/20 pointer-events-none z-[10000]"
        style={{
          x: cursorPosition.x - 6,
          y: cursorPosition.y - 6
        }}
        transition={{
          type: "tween",
          ease: "backOut",
          duration: 0.1
        }}
      />
    </>
  );
};

export default MouseFollower;
