'use client';

import Image from 'next/image';

interface UseCase {
  id: string;
  title: string;
  description: string;
  features: string[];
  bgColor: string;
}

export function UseCasesSection() {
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
    <section
      style={{
        width: '100%',
        padding: '1rem 1.125rem 3rem 1.125rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        background: 'linear-gradient(90deg, rgba(255, 161, 51, 1) 0%, rgba(254, 104, 9, 1) 100%)',
        position: 'relative',
        minHeight: '377px',
        overflow: 'hidden'
      }}
    >
      {/* Use Cases Grid */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          width: '80%',
          maxWidth: '1000px',
          alignItems: 'flex-start'
        }}
      >
        {useCases.map((useCase) => (
          <div
            key={useCase.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              color: '#FFFFFF',
              width: '100%',
              maxWidth: '600px',
              paddingTop: '2.8rem'
            }}
          >
            {/* Title */}
            <h3
              style={{
                fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
                fontWeight: 400,
                fontSize: '27px',
                lineHeight: '102%',
                margin: 0,
                color: '#FFFFFF'
              }}
            >
              <span style={{ fontWeight: 700 }}>Automatiza</span>
              {` citas y recordatorios`}
              <br />
              <span style={{ fontWeight: 700 }}>con IA</span>
            </h3>

            {/* Description */}
            <p
              style={{
                fontFamily: 'Helvetica, Arial, sans-serif',
                fontWeight: 300,
                fontSize: '15px',
                lineHeight: '120%',
                color: 'rgba(255, 255, 255, 0.9)',
                margin: 0
              }}
            >
              {useCase.description}
            </p>

            {/* Features List */}
            <ul
              style={{
                margin: '0.5rem 0 0 0',
                paddingLeft: '1.5rem',
                listStyle: 'disc',
                color: 'rgba(255, 255, 255, 0.85)',
                fontSize: '15px',
                lineHeight: '120%'
              }}
            >
              {useCase.features.map((feature, idx) => (
                <li key={idx} style={{ marginBottom: idx !== useCase.features.length - 1 ? '0.3rem' : 0 }}>
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <button
              style={{
                backgroundColor: '#000000',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '25px',
                padding: '0.75rem 2rem',
                fontFamily: 'Helvetica, Arial, sans-serif',
                fontWeight: 700,
                fontSize: '15px',
                cursor: 'pointer',
                marginTop: '1rem',
                width: 'fit-content'
              }}
            >
              Activa tu agente en 60 segundos
            </button>
          </div>
        ))}
      </div>

      {/* Illustration - Floating Right side */}
      <div
        style={{
          position: 'absolute',
          left:320,
          top: 5,

          display: 'flex',
          zIndex: 1,
          width: '400px',
          height: '400px'
        }}
      >
        <Image
            src="/assets/svg/calendar.svg"
            alt="Calendario flotante"
            width={700}
            height={700}
            style={{
              transform: 'rotate(-15deg)',
              objectFit: 'contain'
            }}
            priority
          />
        </div>
    </section>
  );
}
