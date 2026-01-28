'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

interface CountryCard {
  name: string;
  flagUrl: string;
}

export function FeatureSupportSection() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 1200);
    };
    
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, []);

  const row1: CountryCard[] = [
    { name: 'México', flagUrl: '/assets/svg/Flag_of_Mexico.svg (1) 2.svg' },
    { name: 'Argentina', flagUrl: '/assets/png/rm223-sasi-argentina.png' },
    { name: 'Chile', flagUrl: '/assets/png/rm223-sasi-chile1 (1).png' },
  ];

  const row2: CountryCard[] = [
    { name: 'Colombia', flagUrl: '/assets/png/Flag_of_Colombia.png' },
    { name: 'Peru', flagUrl: '/assets/png/rm223-sasi-ecuador 1 (1).png' },
    { name: 'Venezuela', flagUrl: '/assets/png/Flag_of_Bolivia.png' },
    { name: 'Ecuador', flagUrl: '/assets/png/rm223-sasi-ecuador 1 (1).png' },
  ];

  const row3: CountryCard[] = [
    { name: 'Bolivia', flagUrl: '/assets/png/Flag_of_Bolivia.png' },
    { name: 'Estados Unidos', flagUrl: '/assets/png/Flag_of_Euu.svg (1) 1.png' },
    { name: 'Canadá', flagUrl: '/assets/png/rm223-sasi-canada.png' },
  ];

  const mobileCountries: CountryCard[] = [
    { name: 'Venezuela', flagUrl: '/assets/png/Flag_of_Bolivia.png' },
    { name: 'Bolivia', flagUrl: '/assets/png/Flag_of_Bolivia.png' },
    { name: 'Peru', flagUrl: '/assets/png/rm223-sasi-ecuador 1 (1).png' },
    { name: 'Estados Unidos', flagUrl: '/assets/png/Flag_of_Euu.svg (1) 1.png' },
    { name: 'Colombia', flagUrl: '/assets/png/Flag_of_Colombia.png' },
    { name: 'Canada', flagUrl: '/assets/png/rm223-sasi-canada.png' },
    { name: 'Ecuador', flagUrl: '/assets/png/rm223-sasi-ecuador 1 (1).png' },
    { name: 'Chile', flagUrl: '/assets/png/rm223-sasi-chile1 (1).png' },
    { name: 'México', flagUrl: '/assets/svg/Flag_of_Mexico.svg (1) 2.svg' },
    { name: 'Argentina', flagUrl: '/assets/png/rm223-sasi-argentina.png' },
  ];

  const rows = [
    { items: row1, direction: 'left' as const },
    { items: row2, direction: 'right' as const },
    { items: row3, direction: 'left' as const },
  ];

  const MobileCountryCard = ({ country }: { country: CountryCard }) => (
    <div
      style={{
        width: '196.81px',
        height: '42.807px',
        borderRadius: '21.404px',
        border: '2.088px solid #FFF',
        backgroundColor: '#FFFFFF',
        boxShadow: '0 2.088px 2.088px 0 rgba(0, 0, 0, 0.25)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '0 12px 0 6px',
      }}
    >
      <div
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          overflow: 'hidden',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f5f5f5',
        }}
      >
        <Image
          src={country.flagUrl}
          alt={`Bandera de ${country.name}`}
          width={32}
          height={32}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      <span
        style={{
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontWeight: 700,
          fontSize: '15.661px',
          lineHeight: '112%',
          color: '#000000',
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        {country.name}
      </span>
    </div>
  );

  const DesktopCountryCard = ({ country }: { country: CountryCard }) => (
    <div
      style={{
        height: '44px',
        backgroundColor: '#FFFFFF',
        minWidth: 'fit-content',
        borderRadius: '50px',
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.625rem',
        padding: '6px 16px 6px 6px',
        flexShrink: 0,
        border: '1px solid rgba(0, 0, 0, 0.05)',
        marginRight: '1rem',
      }}
    >
      <div
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          overflow: 'hidden',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f5f5f5',
        }}
      >
        <Image
          src={country.flagUrl}
          alt={`Bandera de ${country.name}`}
          width={32}
          height={32}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      <span
        style={{
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontWeight: 500,
          fontSize: '14px',
          lineHeight: '1',
          color: '#1A1A1A',
          whiteSpace: 'nowrap',
        }}
      >
        {country.name}
      </span>
    </div>
  );

  return (
    <section
      style={{
        width: '100%',
        padding: '3rem 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(180deg, #FFF5EB 0%, #FFF0E5 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @keyframes marquee-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        @keyframes marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        
        .marquee-container {
          display: flex;
          width: max-content;
        }
        
        .marquee-row-left .marquee-container {
          animation: marquee-left 260s linear infinite;
        }
        
        .marquee-row-right .marquee-container {
          animation: marquee-right 240s linear infinite;
        }
      `}</style>

      {/* Title */}
      <h2
        style={{
          fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
          fontWeight: 400,
          fontSize: '27px',
          lineHeight: '102%',
          textAlign: 'center',
          marginBottom: '2rem',
          color: '#1A1A1A',
        }}
      >
        <span style={{ fontWeight: 700 }}>Elyna</span>
        {` llega a tu país`}
      </h2>

      {isDesktop ? (
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            overflow: 'hidden',
          }}
        >
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={row.direction === 'left' ? 'marquee-row-left' : 'marquee-row-right'}
              style={{
                width: '100%',
                overflow: 'hidden',
                display: 'flex',
              }}
            >
              <div className="marquee-container">
                {[...Array(12)].map((_, repeatIndex) => (
                  row.items.map((country, index) => (
                    <DesktopCountryCard 
                      key={`${country.name}-${repeatIndex}-${index}`} 
                      country={country} 
                    />
                  ))
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
            padding: '0 20px',
            maxWidth: '430px',
          }}
        >
          {mobileCountries.map((country, index) => (
            <MobileCountryCard key={`mobile-${country.name}-${index}`} country={country} />
          ))}
        </div>
      )}
    </section>
  );
}
