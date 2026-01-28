'use client';

import { useState } from 'react';
import Image from 'next/image';
import { NavigationButtons } from '../../atoms';
import { FeatureAgendaCard } from '../../molecules/feature-agenda';
import { useScrollReveal } from '@/src/shared/hooks';
import styles from './FeatureAgendaSection.module.css';

const ASSETS = {
  phoneImage: '/assets/svg/iphone.svg', // TODO replace with actual asset
  playIcon: '/assets/svg/play.svg', // TODO replace with actual asset
};

export function FeatureAgendaSection() {
  const sectionReveal = useScrollReveal({ delay: 0, threshold: 0.1 });
  const titleReveal = useScrollReveal<HTMLHeadingElement>({ delay: 300, threshold: 0.5 });
  const phoneReveal = useScrollReveal<HTMLDivElement>({ delay: 800, threshold: 0.3 });
  const cardsReveal = useScrollReveal<HTMLDivElement>({ delay: 1500, threshold: 0.05 });
  const guia1Reveal = useScrollReveal<HTMLDivElement>({ delay: 1200, threshold: 0.3 });
  const guia2Reveal = useScrollReveal<HTMLDivElement>({ delay: 1400, threshold: 0.3 });
  const guia3Reveal = useScrollReveal<HTMLDivElement>({ delay: 1600, threshold: 0.3 });
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Escucha cómo rastrear tu pedido',
      description: 'Deja que la IA gestione el soporte y tu equipo enfoque su tiempo en tareas de mayor valor.',
      image: '/assets/png/Rectangle 93.png',
      backgroundColor: 'black',
      hasDoubleBg: true,
      primaryCircle: 'rgba(254, 104, 9, 1)',
      secondaryCircle: 'rgba(254, 104, 9, 0.42)'
    },
    {
      title: 'Mira cómo Alex agenda una cita',
      description: 'Clínicas dentales, salones de belleza y otros servicios pueden gestionar citas y recordatorios de forma más sencilla con Elyna.',
      image: '/assets/png/Group 184.png',
      backgroundColor: 'rgba(254, 104, 9, 1)',
      hasDoubleBg: true,
      primaryCircle: 'rgba(0, 0, 0, 1)',
      secondaryCircle: 'rgba(0, 0, 0, 0.34)'
    },
    {
      title: 'Escucha cómo rastrear tu pedido',
      description: 'Deja que la IA gestione el soporte y tu equipo enfoque su tiempo en tareas de mayor valor.',
      image: '/assets/png/Rectangle 94.png',
      backgroundColor: 'rgba(255, 161, 51, 1)',
      hasDoubleBg: true,
      primaryCircle: 'rgba(254, 104, 9, 1)',
      secondaryCircle: 'rgba(254, 104, 9, 0.42)'
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const currentSlide_data = slides[currentSlide];

  return (
    <section ref={sectionReveal.ref} className={styles.section} style={sectionReveal.animationStyles}>
      {/* Mobile Only - Original carousel */}
      <div className={styles.mobileOnly}>
        <h2 className={styles.title}>
          La IA de voz ya atiende como una persona.
        </h2>

        {/* Carousel Container with Background Image */}
        <div
          className={styles.carouselContainer}
          style={{
            // TODO: Keep dynamic backgroundImage inline
            backgroundImage: `url('${currentSlide_data.image}')`
          }}
        >
          {/* Overlay */}
          <div className={styles.overlay} />

          {/* Card Content - Single translucent card */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>
              {currentSlide_data.title}
            </h3>
            <p className={styles.cardDescription}>
              {currentSlide_data.description}
            </p>
          </div>

          {/* Navigation Buttons - Right Side */}
          <div className={styles.navigationWrapper}>
            <NavigationButtons
              onPrev={handlePrev}
              onNext={handleNext}
              variant="glass"
              size="sm"
              gap="0.5rem"
              isPrevDisabled={currentSlide === 0}
              isNextDisabled={currentSlide === slides.length - 1}
            />
          </div>
        </div>
      </div>

      {/* Desktop Only - Grid layout */}
      <div className={styles.desktopOnly}>
        <div className={styles.desktopGrid}>
          {/* Left Column - Top: Title */}
          <div className={styles.gridLeftTop}>
            <h2 ref={titleReveal.ref} className={styles.desktopTitle} style={titleReveal.animationStyles}>
              La IA de voz ya puede atender llamadas y hablar como una persona real.
            </h2>
          </div>

          {/* Left Column - Bottom: Phone Image */}
          <div ref={phoneReveal.ref} className={styles.gridLeftBottom} style={phoneReveal.animationStyles}>
            <Image
              src={ASSETS.phoneImage}
              alt="Phone demonstration"
              width={1920}
              height={1600}
              style={{ width: '120%', height: 'auto' }}
            />
          </div>

          {/* Decorative Guide Lines */}
          <div ref={guia1Reveal.ref} className={styles.guia1} style={guia1Reveal.animationStyles}>
            <Image
              src="/assets/svg/guia1.svg"
              alt=""
              width={400}
              height={200}
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
          <div ref={guia2Reveal.ref} className={styles.guia2} style={guia2Reveal.animationStyles}>
            <Image
              src="/assets/svg/guia2.svg"
              alt=""
              width={400}
              height={200}
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
          <div ref={guia3Reveal.ref} className={styles.guia3} style={guia3Reveal.animationStyles}>
            <Image
              src="/assets/svg/guia3.svg"
              alt=""
              width={400}
              height={200}
              style={{ width: '100%', height: 'auto' }}
            />
          </div>

          {/* Right Column - Cards stacked */}
          <div ref={cardsReveal.ref} className={styles.gridRight} style={cardsReveal.animationStyles}>
            {slides.map((slide, index) => (
              <FeatureAgendaCard
                key={index}
                title={slide.title}
                description={slide.description}
                image={slide.image}
                playIcon={ASSETS.playIcon}
                backgroundColor={slide.backgroundColor}
                hasDoubleBg={slide.hasDoubleBg}
                primaryCircle={slide.primaryCircle}
                secondaryCircle={slide.secondaryCircle}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
