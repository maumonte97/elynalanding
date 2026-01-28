import Image from 'next/image';
import styles from './FeatureAgendaCard.module.css';

interface FeatureAgendaCardProps {
  title: string;
  description: string;
  image: string;
  playIcon: string;
  backgroundColor: string;
  hasDoubleBg?: boolean;
  primaryCircle?: string;
  secondaryCircle?: string;
}

export function FeatureAgendaCard({ 
  title, 
  description, 
  image, 
  playIcon, 
  backgroundColor, 
  hasDoubleBg = false,
  primaryCircle,
  secondaryCircle
}: FeatureAgendaCardProps) {
  return (
    <div className={styles.card} style={{ backgroundColor }}>
      {hasDoubleBg && primaryCircle && secondaryCircle && (
        <>
          <div 
            className={styles.secondaryCircle}
            style={{ backgroundColor: secondaryCircle }}
          />
          <div 
            className={styles.primaryCircle}
            style={{ backgroundColor: primaryCircle }}
          />
        </>
      )}
      <div className={styles.imageContainer}>
        <Image
          src={image}
          alt={title}
          width={400}
          height={300}
          style={{ width: '100%', height: 'auto' }}
        />
      </div>
      <div className={styles.playButton}>
        <Image
          src={playIcon}
          alt="Play"
          width={48}
          height={48}
        />
      </div>
      <div className={styles.textContent}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
      </div>
    </div>
  );
}
