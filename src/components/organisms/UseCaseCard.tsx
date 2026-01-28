'use client';

interface UseCaseCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function UseCaseCard({ icon, title, description }: UseCaseCardProps) {
  return (
    <div
      style={{
        backgroundColor: '#1A1A1A',
        borderRadius: '16px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        width: '197px',
        maxHeight: '219px',
        flex: '0 0 197px',
        overflow: 'hidden'
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          flex: '0 0 40px'
        }}
      >
        {icon}
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontWeight: 600,
          fontSize: '14px',
          color: '#FFA133',
          margin: 0,
          flex: '0 0 auto'
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontWeight: 400,
          fontSize: '12px',
          color: '#FFFFFF',
          lineHeight: '140%',
          margin: 0,
          flex: '1 1 auto',
          overflow: 'hidden'
        }}
      >
        {description}
      </p>
    </div>
  );
}
