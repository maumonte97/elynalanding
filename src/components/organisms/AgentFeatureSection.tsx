'use client';

export function AgentFeatureSection() {
  return (
    <section
      style={{
        width: '100%',
        padding: '3rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(180deg, rgba(255, 161, 51, 0.3) 0%, rgba(255, 161, 51, 0.8) 100%)',
        position: 'relative',
        minHeight: 'auto'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          alignItems: 'center'
        }}
      >
        {/* Main Text */}
        <p
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 400,
            fontSize: '15px',
            lineHeight: '140%',
            margin: 0,
            color: '#000000',
            textAlign: 'center'
          }}
        >
          Agentes de voz con IA gestionan llamadas, leads y citas<br />
          para convertir tu operación en un AI sales call center.
        </p>

        {/* List */}
        <ul
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 400,
            fontSize: '15px',
            lineHeight: '140%',
            color: '#000000',
            margin: 0,
            paddingLeft: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}
        >
          <li style={{ margin: 0 }}>Seguimiento automático</li>
          <li style={{ margin: 0 }}>Calificación inteligente</li>
          <li style={{ margin: 0 }}>Cierres más rápidos</li>
        </ul>

        {/* CTA Button */}
        <button
          style={{
            backgroundColor: '#FFA133',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '50px',
            padding: '1rem 2.5rem',
            fontSize: '16px',
            fontWeight: 600,
            fontFamily: 'Helvetica, Arial, sans-serif',
            cursor: 'pointer',
            marginTop: '1rem',
            boxShadow: '0 4px 15px rgba(255, 161, 51, 0.3)'
          }}
        >
          Activa tu agente en 60 segundos
        </button>
      </div>
    </section>
  );
}
