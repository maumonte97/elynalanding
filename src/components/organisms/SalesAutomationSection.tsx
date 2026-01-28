'use client';

import Image from 'next/image';

export function SalesAutomationSection() {
  return (
    <section
      style={{
        width: '100%',
        minHeight: '600px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#000000',
        padding: '2rem'
      }}
    >
      {/* Orange Background Box */}
      <div
        style={{
          position: 'absolute',
          width: 'clamp(300px, 80vw, 524px)',
          height: 'clamp(300px, 60vw, 377px)',
          backgroundColor: '#FE6809',
          borderRadius: '13.102px',
          left: '0',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 1
        }}
      />

      {/* Content Container */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1200px',
          width: '100%',
          position: 'relative',
          zIndex: 2,
          gap: '2rem',
          flexWrap: 'wrap'
        }}
      >
        {/* Left Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            flex: '1 1 300px',
            minWidth: '280px',
            color: 'white'
          }}
        >
          {/* Title */}
          <h2
            style={{
              fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
              fontWeight: 400,
              fontSize: 'clamp(20px, 5vw, 27px)',
              lineHeight: '102%',
              margin: 0,
              color: '#FFFFFF'
            }}
          >
            <span style={{ fontWeight: 700 }}>Automatiza</span>
            {` citas y recordatorios con IA.`}
          </h2>

          {/* Description */}
          <div
            style={{
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontWeight: 300,
              fontSize: 'clamp(13px, 2.5vw, 15px)',
              lineHeight: '112%',
              color: 'rgba(255, 255, 255, 0.9)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            <p style={{ margin: 0 }}>
              Gestiona tu agenda sin esfuerzo: la IA se conecta a tu calendario y maneja confirmaciones y llamadas automáticas.
            </p>

            {/* Feature List */}
            <ul
              style={{
                margin: '0',
                paddingLeft: '1.5rem',
                listStyle: 'disc',
                color: 'rgba(255, 255, 255, 0.85)',
                fontSize: 'clamp(12px, 2vw, 14px)'
              }}
            >
              <li style={{ marginBottom: '0.5rem' }}>Integración con calendarios en vivo</li>
              <li>Funciona con GoHighLevel, Calendly, Cal.com, Google y Apple</li>
            </ul>
          </div>

          {/* Button */}
          <button
            style={{
              backgroundColor: '#000000',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '18.5px',
              padding: '0.875rem 1.75rem',
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(12px, 2vw, 14.231px)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              width: 'fit-content'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#000000';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Activa tu agente en 60 segundos
          </button>
        </div>

        {/* Right Illustration */}
        <div
          style={{
            position: 'relative',
            flex: '1 1 250px',
            minWidth: '250px',
            maxWidth: '400px',
            aspectRatio: '1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}
        >
          <div
            style={{
              textAlign: 'center',
              color: 'rgba(255, 255, 255, 0.5)',
              fontSize: 'clamp(12px, 2vw, 14px)'
            }}
          >
            Ilustración de calendario
          </div>
        </div>
      </div>
    </section>
  );
}
