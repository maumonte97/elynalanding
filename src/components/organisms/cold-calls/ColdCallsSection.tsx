'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/src/shared/hooks';
import styles from './ColdCallsSection.module.css';

export function ColdCallsSection() {
  const contentReveal = useScrollReveal<HTMLDivElement>({ delay: 300, threshold: 0.3 });
  const imageReveal = useScrollReveal<HTMLDivElement>({ delay: 600, threshold: 0.3 });

  return (
    <section className={styles.section}>
      {/* Animated Background Elements */}
      {/* Ellipse 37 - Top Left */}
      <motion.div
        className={styles.ellipse37}
        animate={{ y: [-30, 0, -30] }}
        transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
      />

      {/* Ellipse 38 - Bottom Right */}
      <motion.div
        className={styles.ellipse38}
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
      />

      {/* Ellipse 39 - Center Floating */}
      <motion.div
        className={styles.ellipse39}
        animate={{ 
          x: [-180, 150, -180],
          y: [120, -380, 120]
        }}
        transition={{ duration: 25, ease: 'easeInOut', repeat: Infinity }}
      />

      {/* Onda - Behind Description */}
      <motion.div
        className={styles.onda}
        animate={{ rotate: [0, 2, -2, 0] }}
        transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity }}
      >
        <Image
          src="/assets/svg/onda.svg"
          alt="Onda"
          width={400}
          height={200}
          className={styles.ondaImage}
        />
      </motion.div>

      <div className={styles.content}>
        <div ref={contentReveal.ref} className={styles.contentWrap} style={contentReveal.animationStyles}>
          {/* Title - Mobile Version */}
          <h2 className={`${styles.title} ${styles.titleMobile}`}>
            <span>Automatiza tus </span>
            <span className={styles.titleBold}>cold calls</span>
            <br />
            <span>y acelera ventas con IA.</span>
          </h2>

          {/* Title - Desktop Version */}
          <h2 className={`${styles.title} ${styles.titleDesktop}`}>
            <span className={styles.titleBold}>Automatiza</span>
            <span> tus llamadas en frío y acelera </span>
            <span className={styles.titleBold}>ventas con IA.</span>
          </h2>

          {/* Image - Shows after title in mobile, moves to right in desktop */}
          <div ref={imageReveal.ref} className={styles.imageCol} style={imageReveal.animationStyles}>
            <Image
              src="/assets/svg/chat.svg"
              alt="Chat preview"
              width={500}
              height={500}
              className={styles.chatImage}
              priority
            />
          </div>

          {/* Description */}
          <p className={`${styles.description} ${styles.descriptionMobile}`}>
            Agentes de voz con IA gestionales llamadas, leads y citas para convertir la operación en un AI call center.
          </p>

          <p className={`${styles.description} ${styles.descriptionDesktop}`}>
            Agentes de voz impulsados por IA realizan llamadas, dan seguimiento, califican leads y agendan citas automáticamente. Vende más sin aumentar tu equipo y convierte tu operación en un AI sales call center.
          </p>

          {/* Features List */}
          <ul className={styles.features}>
            <li className={styles.featureItem}>Seguimiento automático</li>
            <li className={styles.featureItem}>Calificación inteligente</li>
            <li className={styles.featureItem}>Cierre más rápidos</li>
          </ul>

          {/* CTA Button */}
          <button className={styles.button}>
            Activa tu agente en 60 segundos
          </button>
        </div>
      </div>
    </section>
  );
}
