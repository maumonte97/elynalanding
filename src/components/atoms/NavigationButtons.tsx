'use client';

import Image from 'next/image';

interface NavigationButtonsProps {
  onPrev: () => void;
  onNext: () => void;
  variant?: 'default' | 'glass' | 'carousel';
  size?: 'sm' | 'md' | 'lg';
  gap?: string;
  isPrevDisabled?: boolean;
  isNextDisabled?: boolean;
}

export function NavigationButtons({
  onPrev,
  onNext,
  variant = 'default',
  size = 'md',
  gap = '1rem',
  isPrevDisabled = false,
  isNextDisabled = false
}: NavigationButtonsProps) {
  const sizeStyles = {
    sm: { width: '30px', height: '30px', imageSize: 16 },
    md: { width: '32px', height: '32px', imageSize: 18 },
    lg: { width: '40px', height: '40px', imageSize: 20 }
  };

  const style = sizeStyles[size];

  const getButtonStyle = () => {
    const baseStyle = {
      backgroundColor: 'transparent',
      border: 'none',
      width: style.width,
      height: style.height,
      borderRadius: '50%',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      transition: 'all 0.2s'
    };

    if (variant === 'glass') {
      return {
        ...baseStyle,
        backgroundColor: 'transparent',
        border: 'none',
        backdropFilter: 'blur(4px)'
      };
    }

    if (variant === 'carousel') {
      return {
        ...baseStyle,
        backgroundColor: 'transparent',
        border: 'none'
      };
    }

    return baseStyle;
  };

  return (
    <div
      style={{
        display: 'flex',
        gap,
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <button
        type="button"
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onPrev();
        }}
        disabled={isPrevDisabled}
        style={{
          ...getButtonStyle(),
          opacity: isPrevDisabled ? 0.5 : 1,
          cursor: isPrevDisabled ? 'not-allowed' : 'pointer'
        }}
        onMouseEnter={(e) => {
          if (!isPrevDisabled) {
            if (variant === 'glass') {
              // No change on hover for glass variant
            } else if (variant !== 'carousel') {
              e.currentTarget.style.opacity = '0.8';
            }
          }
        }}
        onMouseLeave={(e) => {
          if (!isPrevDisabled) {
            if (variant === 'glass') {
              // No change on hover for glass variant
            } else if (variant !== 'carousel') {
              e.currentTarget.style.opacity = '1';
            }
          }
        }}
      >
        <Image
          src="/assets/svg/ArrowLeft.svg"
          alt="Previous"
          width={style.imageSize}
          height={style.imageSize}
          style={{ 
            opacity: variant === 'glass' ? 0.9 : variant === 'carousel' ? 1 : 0.6,
            filter: variant === 'carousel' ? 'brightness(0)' : 'none'
          }}
        />
      </button>
      <button
        type="button"
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onNext();
        }}
        disabled={isNextDisabled}
        style={{
          ...getButtonStyle(),
          opacity: isNextDisabled ? 0.5 : 1,
          cursor: isNextDisabled ? 'not-allowed' : 'pointer'
        }}
        onMouseEnter={(e) => {
          if (!isNextDisabled) {
            if (variant === 'glass') {
              // No change on hover for glass variant
            } else if (variant !== 'carousel') {
              e.currentTarget.style.opacity = '0.8';
            }
          }
        }}
        onMouseLeave={(e) => {
          if (!isNextDisabled) {
            if (variant === 'glass') {
              // No change on hover for glass variant
            } else if (variant !== 'carousel') {
              e.currentTarget.style.opacity = '1';
            }
          }
        }}
      >
        <Image
          src="/assets/svg/ArrowRight.svg"
          alt="Next"
          width={style.imageSize}
          height={style.imageSize}
          style={{ 
            opacity: variant === 'glass' ? 0.9 : variant === 'carousel' ? 1 : 0.6,
            filter: variant === 'carousel' ? 'brightness(0)' : 'none'
          }}
        />
      </button>
    </div>
  );
}
