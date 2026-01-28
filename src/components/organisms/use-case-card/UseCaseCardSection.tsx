'use client';

import Image from 'next/image';
import { useScrollReveal } from '@/src/shared/hooks';
import styles from './UseCaseCardSection.module.css';

interface UseCaseCard {
  id: string;
  title: string;
  description: string;
  features: string[];
}

// Asset paths
const ASSETS = {
  robot: '/assets/svg/robot.svg',
  robotDesk: '/assets/svg/robot-desk.svg',
  connectorSphere: '/assets/svg/Ellipse 61.svg',
  connectorCurve: '/assets/svg/Vector 44.svg',
};

export function UseCaseCardSection() {
  const leftVisualReveal = useScrollReveal<HTMLDivElement>({ delay: 300, threshold: 0.3 });
  const rightCardReveal = useScrollReveal<HTMLDivElement>({ delay: 600, threshold: 0.3 });

  const useCases: UseCaseCard[] = [
    {
      id: 'customer-support',
      title: 'Automatiza tu soporte al cliente con IA',
      description: 'Responde llamadas al instante y elimina tiempos de espera con un call center inteligente disponible 24/7.',
      features: [
        'Llamadas simultáneas',
        'Integración en tiempo real',
        'Documentos de soporte automatizados'
      ]
    }
  ];

  return (
    <section className={styles.section}>
      <div className={styles.wrapper}>
        {useCases.map((useCase) => (
          <div key={useCase.id}>
            {/* MOBILE LAYOUT - Keep as-is */}
            <div className={styles.mobileOnly}>
              <div className={styles.card}>
                {/* Left Content */}
                <div className={styles.leftContent}>
                  {/* Title */}
                  <h3 className={styles.title}>
                    <span className={styles.titleBold}>Automatiza</span>
                    {` tu `}
                    <span className={styles.titleRegular}>soporte al cliente con</span>
                    <br />
                    <span className={styles.titleBold}>IA</span>
                  </h3>

                  {/* Description */}
                  <p className={styles.description}>
                    {useCase.description}
                  </p>

                  {/* Features List */}
                  <ul className={styles.features}>
                    {useCase.features.map((feature, idx) => (
                      <li key={idx} className={styles.featureItem}>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button className={styles.button}>
                    Activa tu agente en 60 segundos
                  </button>
                </div>

                {/* Right Illustration */}
                <div className={styles.rightIllustration}>
                  <Image
                    src={ASSETS.robot}
                    alt="Robot avatar"
                    width={200}
                    height={322}
                    className={styles.robotImage}
                    priority
                  />
                </div>
              </div>
            </div>

            {/* DESKTOP LAYOUT - New two-column design */}
            <div className={styles.desktopOnly}>
              <div className={styles.desktopLayout}>
                {/* Left Visual Composition */}
                <div ref={leftVisualReveal.ref} className={styles.leftVisual} style={leftVisualReveal.animationStyles}>
                  <Image
                    src={ASSETS.robotDesk}
                    alt="Robot desk illustration"
                    width={800}
                    height={500}
                    className={styles.robotDeskImage}
                    priority
                  />
                </div>

                {/* Right Black Card */}
                <div ref={rightCardReveal.ref} className={styles.rightCard} style={rightCardReveal.animationStyles}>
                  {/* Center Connector */}
                  <div className={styles.connector}>
                    <Image
                      src={ASSETS.connectorSphere}
                      alt=""
                      width={20}
                      height={20}
                      className={styles.connectorSphere}
                    />
                    <Image
                      src={ASSETS.connectorCurve}
                      alt=""
                      width={165}
                      height={150}
                      className={styles.connectorCurve}
                    />
                  </div>

                  {/* Title */}
                  <h3 className={styles.title}>
                    <span className={styles.titleBold}>Automatiza</span>
                    {` tu `}
                    <span className={styles.titleRegular}>soporte al cliente</span>
                    <br />
                    <span className={styles.titleRegular}>con </span>
                    <span className={styles.titleBold}>IA</span>
                  </h3>

                  {/* Description */}
                  <p className={styles.description}>
                    {useCase.description}
                  </p>

                  {/* Features List */}
                  <ul className={styles.features}>
                    {useCase.features.map((feature, idx) => (
                      <li key={idx} className={styles.featureItem}>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button className={styles.button}>
                    Activa tu agente en 60 segundos
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
