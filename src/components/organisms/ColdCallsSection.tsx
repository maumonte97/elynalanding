'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function ColdCallsSection() {
  return (
    <section
      style={{
        width: '100%',
        padding: '3rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom, rgba(255, 255, 255, 1) 44% ,rgba(255, 161, 51, 1) 100%)',
        position: 'relative',
        minHeight: '1000px',
        overflow: 'hidden'
      }}
    >
      {/* Animated Background Elements */}
      {/* Ellipse 37 - Top Left */}
      <motion.div
        style={{
          position: 'absolute',
           top: 590,
          left: 0,
          zIndex: 0,
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          background: 'linear-gradient(to bottom, rgba(255, 161, 51, 1) 0%, rgba(255, 255, 255, 1) 100%)'
        }}
        animate={{ y: [-30, 0, -30] }}
        transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
      />

      {/* Ellipse 38 - Bottom Right */}
      <motion.div
        style={{
          position: 'absolute',
          top: 590,
          right:0,  
          zIndex: 0,
          width: '55px',
          height: '55px',
          borderRadius: '50%',
          background: 'linear-gradient(to bottom, rgba(255, 161, 51, 1) 0%, rgba(255, 255, 255, 1) 100%)'
        }}
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
      />

      {/* Ellipse 39 - Center Floating */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          marginTop: '-60px',
          marginLeft: '-60px',
          zIndex: 0,
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'linear-gradient(to bottom, rgba(255, 161, 51, 1) 0%, rgba(255, 255, 255, 1) 100%)'
        }}
        animate={{ 
          x: [-180, 150, -180],
          y: [120, -380, 120]
        }}
        transition={{ duration: 25, ease: 'easeInOut', repeat: Infinity }}
      />

      {/* Onda - Behind Description */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: 150,
          left: '50%',
          marginLeft: '-200px',
          zIndex: 0,
          opacity: 1,
          width: '400px',
          height: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        animate={{ rotate: [0, 2, -2, 0] }}
        transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity }}
      >
        <Image
          src="/assets/svg/onda.svg"
          alt="Onda"
          width={400}
          height={200}
          style={{ objectFit: 'contain' }}
        />
      </motion.div>
      <div
        style={{
          width: '100%',
          maxWidth: '900px',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1
        }}
      >
        {/* Title */}
        <h2
          style={{
            fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
            fontWeight: 400,
            fontSize: '27px',
            lineHeight: '102%',
            margin: 0,
            color: '#000000',
            textAlign: 'center',
            maxWidth: '600px'
          }}
        >
          <span style={{ fontWeight: 400 }}>Automatiza tus </span>
          <span style={{ fontWeight: 700 }}>cold calls</span>
          <br />
          <span style={{ fontWeight: 400 }}>y acelera ventas con IA.</span>
        </h2>

        {/* Main Card with Chat Image */}
        <Image
          src="/assets/svg/chat.svg"
          alt="Chat preview"
          width={500}
          height={500}
          style={{
            objectFit: 'contain'
          }}
          priority
        />

        {/* Description */}
        <p
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 300,
            fontSize: '14px',
            lineHeight: '120%',
            color: '#000000',
            margin: 0,
            maxWidth: '500px',
            padding: '0 2.6rem'
          }}
        >
          Agentes de voz con IA gestionales llamadas, leads y citas para convertir la operación en un AI call center.
        </p>

        {/* Features List */}
        <ul
          style={{
            margin: '0',
            paddingLeft: '1.2rem',
            listStyle: 'disc',
            color: '#000000',
            fontSize: '13px',
            lineHeight: '120%',
          }}
        >
          <li style={{ marginBottom: '0.4rem' }}>Seguimiento automático</li>
          <li style={{ marginBottom: '0.4rem' }}>Calificación inteligente</li>
          <li>Cierre más rápidos</li>
        </ul>

        {/* CTA Button */}
        <button
          style={{
            backgroundColor: '#FFA133',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '25px',
            padding: '0.8rem 2rem',
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 700,
            fontSize: '14px',
            cursor: 'pointer',
            marginTop: '1rem',
            transition: 'background-color 0.3s ease'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#FF8C00')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#FFA133')}
        >
          Activa tu agente en 60 segundos
        </button>
      </div>
    </section>
  );
}
