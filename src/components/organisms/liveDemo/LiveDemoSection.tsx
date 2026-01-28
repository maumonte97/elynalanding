'use client';

import { useState } from 'react';
import { NavigationButtons } from '../../atoms';
import { useIsDesktop, useScrollReveal } from '@/src/shared/hooks';

import { LiveDemoForm } from './LiveDemoForm';
import { SlideToCall } from './SlideToCall';
import styles from './LiveDemoSection.module.css';
import { LiveDemoHeader } from './LiveDemoHeader';
import { LiveDemoCopy } from './LiveDemoCopy';

export function LiveDemoSection() {
  const isDesktop = useIsDesktop();
  const sectionReveal = useScrollReveal({ delay: 300 });
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: ''
  });

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % 2);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + 2) % 2);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // On mobile: show copy on slide 0, form on slide 1
  // On desktop: always show both
  const showCopy = isDesktop || currentSlide === 0;
  const showForm = isDesktop || currentSlide === 1;

  return (
    <section ref={sectionReveal.ref} className={styles.section} style={sectionReveal.animationStyles}>
      <div className={styles.card}>
        <div className={`${styles.left} ${showCopy ? styles.leftVisible : styles.leftHidden}`}>
          <LiveDemoHeader />
          <LiveDemoCopy />
        </div>

        <div className={`${styles.right} ${showForm ? styles.rightVisible : styles.rightHidden}`}>
          <LiveDemoForm formData={formData} onInputChange={handleInputChange} />
          <SlideToCall />
        </div>

        {!isDesktop && (
          <div className={`${styles.mobileNav} ${showForm ? styles.mobileNavForm : ''}`}>
            <NavigationButtons
              onPrev={handlePrev}
              onNext={handleNext}
              size="md"
              gap="12px"
            />
          </div>
        )}
      </div>
    </section>
  );
}


