import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsMoving(true);
    };

    const handleMouseLeave = () => {
      setIsMoving(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Hide default cursor */}
      <style>{`
        * {
          cursor: none;
        }
        a, button {
          cursor: none;
        }
        .neon-cursor {
          box-shadow: 0 0 10px rgba(249, 115, 22, 0.8), 0 0 20px rgba(249, 115, 22, 0.6), 0 0 30px rgba(249, 115, 22, 0.4), inset 0 0 10px rgba(249, 115, 22, 0.4);
        }
        .neon-trail {
          box-shadow: 0 0 8px rgba(249, 115, 22, 0.6), 0 0 15px rgba(249, 115, 22, 0.4);
        }
      `}</style>

      {/* Main neon cursor dot */}
      <motion.div
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
        }}
        transition={{
          duration: 0,
        }}
        className="pointer-events-none fixed w-4 h-4 bg-orange-500 rounded-full z-50 neon-cursor"
      />

      {/* Trailing neon ring */}
      <motion.div
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{
          duration: 0.15,
        }}
        className="pointer-events-none fixed w-8 h-8 border-2 border-orange-500 rounded-full z-40 neon-trail"
      />
    </>
  );
};

export default CustomCursor;
