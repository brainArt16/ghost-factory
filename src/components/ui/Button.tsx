'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { forwardRef } from 'react';
import { useSound } from '@/lib/context/SoundContext';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: 'primary' | 'secondary' | 'danger';
  children: React.ReactNode;
  disableSound?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', className = '', disabled, disableSound = false, children, onClick, ...props }, ref) => {
    const { playButtonClick } = useSound();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!disabled && !disableSound) {
        playButtonClick();
      }
      onClick?.(e);
    };
    const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variantStyles = {
      primary: 'bg-[#00FFB2] text-black hover:bg-[#00dd99] hover:text-white disabled:hover:bg-[#00FFB2] transition-all',
      secondary: 'bg-[#2A2A2C] text-white border border-[#00FFB2] hover:bg-[#3a3a3a] hover:text-[#00FFB2] disabled:hover:bg-[#2A2A2C] transition-all',
      danger: 'bg-[#ff3366] text-white hover:bg-[#dd2255] disabled:hover:bg-[#ff3366]',
    };

    return (
      <motion.button
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        disabled={disabled}
        onClick={handleClick}
        whileHover={!disabled ? { scale: 1.02 } : {}}
        whileTap={!disabled ? { scale: 0.98 } : {}}
        animate={
          !disabled && variant === 'primary'
            ? {
                boxShadow: [
                  '0 0 10px rgba(0, 255, 178, 0.3)',
                  '0 0 20px rgba(0, 255, 178, 0.5)',
                  '0 0 10px rgba(0, 255, 178, 0.3)',
                ],
              }
            : {}
        }
        transition={{
          boxShadow: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
