import { useState, useEffect, useRef } from 'react';

interface TextHoverState {
  isHovering: boolean;
  position: { x: number; y: number };
  element: HTMLElement | null;
  text: string;
  color: string;
}

export const useTextHoverEffect = () => {
  // Use refs to avoid React hook errors with conditional execution
  const timeoutRef = useRef<number | null>(null);
  const lastTargetRef = useRef<HTMLElement | null>(null);
  const isHoveringRef = useRef(false);
  
  const [hoverState, setHoverState] = useState<TextHoverState>({
    isHovering: false,
    position: { x: 0, y: 0 },
    element: null,
    text: '',
    color: 'radial-gradient(circle at center, rgba(110, 0, 255, 0.08) 0%, rgba(110, 0, 255, 0.04) 40%, rgba(0, 0, 0, 0) 70%)' // Default x.ai-like subtle gradient
  });

  const getTextHighlightColor = (target: HTMLElement): string => {
    // Get the computed style to extract the text color
    const style = window.getComputedStyle(target);
    const textColor = style.color;
    
    // Create a radial gradient that's more x.ai-like
    let color = 'radial-gradient(circle, rgba(110, 0, 255, 0.03) 0%, rgba(0, 0, 0, 0) 70%)'; // Default fallback
    
    // Extract RGB values from text color
    const rgbMatch = textColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (rgbMatch) {
      const [, r, g, b] = rgbMatch.map(Number);
      
      // Create a subtle radial gradient with the text color
      color = `radial-gradient(circle at center, rgba(${r}, ${g}, ${b}, 0.08) 0%, rgba(${r}, ${g}, ${b}, 0.04) 40%, rgba(0, 0, 0, 0) 70%)`;
    }
    
    // Special handling for different text classes with custom gradients
    if (target.classList.contains('text-primary') || target.closest('.text-primary')) {
      color = 'radial-gradient(circle at center, rgba(110, 0, 255, 0.08) 0%, rgba(110, 0, 255, 0.04) 40%, rgba(0, 0, 0, 0) 70%)';
    } else if (target.classList.contains('text-secondary') || target.closest('.text-secondary')) {
      color = 'radial-gradient(circle at center, rgba(0, 216, 255, 0.08) 0%, rgba(0, 216, 255, 0.04) 40%, rgba(0, 0, 0, 0) 70%)';
    } else if (target.classList.contains('text-accent') || target.closest('.text-accent')) {
      color = 'radial-gradient(circle at center, rgba(255, 54, 185, 0.08) 0%, rgba(255, 54, 185, 0.04) 40%, rgba(0, 0, 0, 0) 70%)';
    }

    // Special handling for gradient text
    if (target.classList.contains('bg-gradient-to-r') && 
        window.getComputedStyle(target).backgroundClip === 'text') {
      color = 'radial-gradient(circle at center, rgba(110, 0, 255, 0.06) 0%, rgba(0, 216, 255, 0.03) 50%, rgba(0, 0, 0, 0) 70%)';
    }
    
    return color;
  };

  const handleMouseMove = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    
    // Check if the target or its parent is a text element we want to highlight
    const isTextElement = 
      target.tagName === 'P' || 
      target.tagName === 'SPAN' || 
      target.tagName === 'H1' || 
      target.tagName === 'H2' || 
      target.tagName === 'H3' || 
      target.tagName === 'H4' || 
      target.tagName === 'H5' || 
      target.tagName === 'H6' || 
      target.tagName === 'A' || 
      target.tagName === 'LI' || 
      target.tagName === 'BUTTON' ||
      // Also check parent elements for text
      target.closest('p,span,h1,h2,h3,h4,h5,h6,a,li,button');
    
    // Always update the position for smooth tracking
    setHoverState(prev => ({
      ...prev,
      position: { x: e.clientX, y: e.clientY }
    }));
    
    // Clear any existing timeout
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    
    if (isTextElement) {
      isHoveringRef.current = true;
      lastTargetRef.current = target;
      
      const textElement = target.tagName === 'P' || 
                         target.tagName === 'SPAN' || 
                         target.tagName === 'H1' || 
                         target.tagName === 'H2' || 
                         target.tagName === 'H3' || 
                         target.tagName === 'H4' || 
                         target.tagName === 'H5' || 
                         target.tagName === 'H6' || 
                         target.tagName === 'A' || 
                         target.tagName === 'LI' || 
                         target.tagName === 'BUTTON' 
                         ? target 
                         : target.closest('p,span,h1,h2,h3,h4,h5,h6,a,li,button') as HTMLElement;
      
      const color = getTextHighlightColor(textElement);
      
      setHoverState({
        isHovering: true,
        position: { x: e.clientX, y: e.clientY },
        element: textElement,
        text: textElement.textContent || '',
        color
      });
    } else {
      // Add a small delay before turning off the effect to prevent flickering
      timeoutRef.current = window.setTimeout(() => {
        if (!isHoveringRef.current) {
          setHoverState(prev => ({
            ...prev,
            isHovering: false
          }));
        }
      }, 100);
      
      isHoveringRef.current = false;
    }
  };

  // Clean up on unmount
  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return hoverState;
};

export default useTextHoverEffect;