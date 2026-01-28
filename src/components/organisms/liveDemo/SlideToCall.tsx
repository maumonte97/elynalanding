import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './SlideToCall.module.css';

export function SlideToCall() {
  const [isDragging, setIsDragging] = useState(false);
  const [dragProgress, setDragProgress] = useState(0);
  const buttonRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    const progress = Math.min(Math.max(relativeX / rect.width, 0), 1);

    setDragProgress(progress);

    if (progress >= 0.9) {
      setDragProgress(1);
      setIsDragging(false);
      console.log('¡Llamada iniciada!');
    }
  };

  const handleMouseUp = () => {
    if (dragProgress < 0.9) {
      setDragProgress(0);
    }
    setIsDragging(false);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const relativeX = touch.clientX - rect.left;
    const progress = Math.min(Math.max(relativeX / rect.width, 0), 1);

    setDragProgress(progress);

    if (progress >= 0.9) {
      setDragProgress(1);
      setIsDragging(false);
      console.log('¡Llamada iniciada!');
    }
  };

  const handleTouchEnd = () => {
    if (dragProgress < 0.9) {
      setDragProgress(0);
    }
    setIsDragging(false);
  };

  useEffect(() => {
    if (dragProgress === 1) {
      const timer = setTimeout(() => {
        setDragProgress(0);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [dragProgress]);

  return (
    <div
      ref={buttonRef}
      className={`${styles.button} ${isDragging ? styles.grabbing : ''}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className={styles.progressBar}
        style={{ width: `${dragProgress * 100}%` }}
      />

      {dragProgress !== 1 && (
        <span
          className={styles.text}
          style={{ opacity: Math.max(0, 1 - dragProgress * 2) }}
        >
          SLIDE TO CALL
        </span>
      )}

      {dragProgress !== 1 && (
        <div
          className={styles.arrowIcon}
          style={{
            left: `${
              20 +
              dragProgress * ((buttonRef.current?.offsetWidth || 400) - 32) +
              32 +
              7
            }px`,
            opacity: Math.max(0, 1 - dragProgress * 1.5),
          }}
        >
          <Image src="/assets/svg/Arrow_1.svg" alt="Arrow" width={23} height={23} />
        </div>
      )}

      <div
        className={`${styles.slider} ${
          dragProgress === 1 ? styles.sliderExpanded : ''
        }`}
        style={{
          transform:
            dragProgress === 1
              ? 'translateX(0) translateY(0)'
              : `translateX(${
                  dragProgress * ((buttonRef.current?.offsetWidth || 400) - 32)
                }px) translateY(-50%)`,
        }}
      >
        {dragProgress !== 1 ? (
          <div className={styles.sliderContent}>
            <Image
              src="/assets/svg/Objects.svg"
              alt="Phone"
              width={19}
              height={22}
              style={{ opacity: 0.9 }}
            />
            <div
              className={styles.sliderArrow}
              style={{ opacity: Math.max(0, 1 - dragProgress * 1.5) }}
            >
              <Image src="/assets/svg/Arrow_2.svg" alt="Arrow" width={7} height={7} />
            </div>
          </div>
        ) : (
          <div className={styles.sliderCompleted}>
            <Image
              src="/assets/svg/Objects.svg"
              alt="Phone"
              width={19}
              height={22}
              className={styles.scaleIn}
            />
            <Image
              src="/assets/svg/Arrow_2.svg"
              alt="Arrow"
              width={7}
              height={7}
              className={`${styles.scaleIn} ${styles.completedArrow}`}
            />
          </div>
        )}
      </div>
    </div>
  );
}
