'use client';

import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

interface DialProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  unit?: string;
  size?: number;
  className?: string;
}

const Dial: React.FC<DialProps> = ({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  unit = 'kW',
  size = 120,
  className = '',
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const dialRef = useRef<HTMLDivElement>(null);

  // Convert value to angle (0-270 degrees, leaving 90 degrees gap at bottom)
  const valueToAngle = (val: number) => {
    const percentage = (val - min) / (max - min);
    return percentage * 270 - 135; // -135 to 135 degrees
  };

  const angleToValue = (angle: number) => {
    // Normalize angle to 0-270 range
    let normalizedAngle = angle + 135;
    if (normalizedAngle < 0) normalizedAngle = 0;
    if (normalizedAngle > 270) normalizedAngle = 270;
    
    const percentage = normalizedAngle / 270;
    let newValue = min + percentage * (max - min);
    
    // Round to step
    newValue = Math.round(newValue / step) * step;
    
    // Clamp to min/max
    return Math.max(min, Math.min(max, newValue));
  };

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !dialRef.current) return;

    const rect = dialRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    
    // Calculate angle in degrees
    let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
    
    const newValue = angleToValue(angle);
    onChange(newValue);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  const angle = valueToAngle(value);

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-white">{label}</label>
      )}
      
      <div
        ref={dialRef}
        className="relative cursor-pointer select-none"
        style={{ width: size, height: size }}
        onMouseDown={handleMouseDown}
      >
        {/* Dial background circle */}
        <svg
          width={size}
          height={size}
          viewBox="0 0 120 120"
          className="absolute inset-0"
        >
          {/* Background arc */}
          <path
            d="M 20 60 A 40 40 0 1 1 100 60"
            fill="none"
            stroke="#2a2a2a"
            strokeWidth="8"
            strokeLinecap="round"
          />
          
          {/* Value arc */}
          <motion.path
            d="M 20 60 A 40 40 0 1 1 100 60"
            fill="none"
            stroke="#00ff88"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="188.5"
            strokeDashoffset={188.5 - (188.5 * ((value - min) / (max - min)))}
            initial={false}
            animate={{
              strokeDashoffset: 188.5 - (188.5 * ((value - min) / (max - min))),
            }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          />
        </svg>
        
        {/* Center circle with value */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-[#1a1a1a] border-2 border-[#2a2a2a] flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-[#00ff88] font-mono">
              {value.toFixed(1)}
            </span>
            <span className="text-xs text-[#666666]">{unit}</span>
          </div>
        </div>
        
        {/* Rotating indicator */}
        <motion.div
          className="absolute top-1/2 left-1/2 origin-left"
          style={{
            width: size / 2 - 20,
            height: 3,
            marginTop: -1.5,
          }}
          animate={{ rotate: angle }}
          transition={{ type: 'spring', stiffness: 100, damping: 15 }}
        >
          <div className="absolute right-0 w-3 h-3 bg-[#00ff88] rounded-full shadow-[0_0_10px_rgba(0,255,136,0.5)]" />
        </motion.div>
      </div>
    </div>
  );
};

export default Dial;
