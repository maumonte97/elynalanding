'use client';

import Image from 'next/image';
import { useScrollReveal } from '@/src/shared/hooks';
import styles from './UseCasesSection.module.css';

interface UseCase {
  id: string;
  title: string;
  description: string;
  features: string[];
  bgColor: string;
}

export function UseCasesSection() {
  const contentReveal = useScrollReveal<HTMLDivElement>({ delay: 300, threshold: 0.3 });
  const imageReveal = useScrollReveal<HTMLDivElement>({ delay: 600, threshold: 0.3 });

  const useCases: UseCase[] = [
    {
      id: 'customer-support',
      title: 'Automatiza tu soporte al cliente con IA.',
      description: 'Gestiona tu agenda sin esfuerzo: la IA se conecta a tu calendario y maneja confirmaciones y llamadas automáticas. Integración con calendarios en vivo Funciona con GoHighLevel, Calendly, Cal.com, Google y Apple',
      features: [
        'Llamadas simultáneas',
        'Integración en tiempo real',
        'Documentos de soporte automatizados'
      ],
      bgColor: '#FFA133'
    }
  ];

  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <div className={styles.cardInner}>
          {/* Use Cases Content */}
          <div className={styles.useCasesContainer}>
            {useCases.map((useCase) => (
              <div ref={contentReveal.ref} key={useCase.id} className={styles.useCaseCard} style={contentReveal.animationStyles}>
                {/* Title */}
                <h3 className={styles.title}>
                  <span className={styles.titleBold}>Automatiza</span>
                  {` citas y recordatorios`}
                  <br />
                  <span className={styles.titleBold}>con IA</span>
                </h3>

                {/* Description */}
                <p className={styles.description}>
                  {useCase.description}
                </p>

                {/* Features List */}
                <ul className={styles.featuresList}>
                  {useCase.features.map((feature, idx) => (
                    <li 
                      key={idx} 
                      className={idx !== useCase.features.length - 1 ? styles.featureItem : styles.featureItemLast}
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className={styles.ctaButton}>
                  Activa tu agente en 60 segundos
                </button>
              </div>
            ))}
          </div>

          {/* Illustration - Floating Right side */}
          <div ref={imageReveal.ref} className={styles.illustrationWrapper} style={imageReveal.animationStyles}>
            <Image
              src="/assets/svg/calendar.svg"
              alt="Calendario flotante"
              width={700}
              height={700}
              className={styles.calendarImage}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}