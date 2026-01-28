'use client';

import { useState, useEffect } from 'react';

const ElynaLogo = ({ width, height }: { width: string; height: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="92"
    height="35"
    viewBox="0 0 92 35"
    fill="none"
    style={{ width, height, flexShrink: 0 }}
  >
    <path
      d="M0 0H17.7142V4.86268H5.65346V10.7803H15.4528V15.4158H5.65346V21.5219H18.1281V26.3846H0V0Z"
      fill="white"
    />
    <path
      d="M21.1063 0H26.4198V26.3828H21.1063V0Z"
      fill="white"
    />
    <path
      d="M33.8838 7.00957L38.595 20.9178L43.1935 7.00957H48.884L40.2911 29.1338C39.8384 30.3138 39.4105 31.2384 39.0089 31.9042C38.6073 32.5699 38.0984 33.0719 37.4819 33.4118C36.8655 33.7517 36.0695 33.9208 35.0885 33.9208H29.9246V29.435H32.8641C33.5421 29.435 34.0317 29.3223 34.3347 29.0951C34.6358 28.8696 34.9247 28.4293 35.2012 27.7759L35.6908 26.4938L28.2286 7.00781H33.882L33.8838 7.00957Z"
      fill="white"
    />
    <path
      d="M67.389 8.8941C68.8455 10.3013 69.5746 12.6261 69.5746 15.8667V26.3828H64.2611V16.1696C64.2611 12.8286 62.9542 11.1572 60.3406 11.1572C58.9581 11.1572 57.8908 11.6222 57.137 12.5521C56.3832 13.482 56.0063 14.7888 56.0063 16.4726V26.3846H50.6927V7.00961H55.3282L55.8179 9.42246C56.4959 8.59294 57.3131 7.94657 58.2677 7.48162C59.2223 7.01666 60.4023 6.78418 61.8112 6.78418C64.0726 6.78418 65.9324 7.48866 67.389 8.8941Z"
      fill="white"
    />
    <path
      d="M92 21.8971V26.3829H89.286C86.8485 26.3829 85.6544 25.3279 85.7055 23.2162C85.001 24.3222 84.1345 25.1641 83.1041 25.7418C82.0738 26.3194 80.8304 26.6083 79.3722 26.6083C77.2112 26.6083 75.4711 26.1116 74.152 25.1201C72.8328 24.1285 72.1724 22.7266 72.1724 20.9178C72.1724 18.8572 72.9314 17.2686 74.4531 16.1503C75.973 15.0319 78.1781 14.4736 81.0682 14.4736H84.9129V13.5314C84.9129 12.6525 84.5853 11.9551 83.9337 11.439C83.2803 10.9248 82.4014 10.6659 81.2954 10.6659C80.3162 10.6659 79.5113 10.879 78.8825 11.3069C78.2538 11.7349 77.8769 12.3126 77.7519 13.04H72.6268C72.8029 11.0551 73.6817 9.51581 75.265 8.42386C76.8484 7.33191 78.9459 6.78418 81.5596 6.78418C84.1732 6.78418 86.4152 7.38651 87.9105 8.59294C89.4057 9.79936 90.1525 11.5465 90.1525 13.8325V20.6537C90.1525 21.1309 90.2529 21.4585 90.4537 21.6329C90.6544 21.809 90.9679 21.8971 91.3959 21.8971H91.9982H92ZM84.9147 18.0154H81.033C79.9269 18.0154 79.0657 18.2355 78.4511 18.6758C77.8346 19.1161 77.5282 19.7378 77.5282 20.5409C77.5282 21.219 77.7853 21.7597 78.3013 22.1612C78.8156 22.5628 79.5131 22.7636 80.3937 22.7636C81.7744 22.7636 82.8681 22.3673 83.673 21.5765C84.4761 20.7857 84.8918 19.7237 84.9164 18.3923V18.0154H84.9147Z"
      fill="white"
    />
    <path
      d="M23.9858 34.6241C25.5324 34.6241 26.7861 33.3703 26.7861 31.8238C26.7861 30.2772 25.5324 29.0234 23.9858 29.0234C22.4392 29.0234 21.1855 30.2772 21.1855 31.8238C21.1855 33.3703 22.4392 34.6241 23.9858 34.6241Z"
      fill="white"
    />
    <path
      d="M17.0344 33.9561C18.2124 33.9561 19.1672 33.0012 19.1672 31.8232C19.1672 30.6453 18.2124 29.6904 17.0344 29.6904C15.8565 29.6904 14.9016 30.6453 14.9016 31.8232C14.9016 33.0012 15.8565 33.9561 17.0344 33.9561Z"
      fill="white"
    />
    <path
      d="M11.4707 33.2118C12.2382 33.2118 12.8603 32.5897 12.8603 31.8222C12.8603 31.0548 12.2382 30.4326 11.4707 30.4326C10.7033 30.4326 10.0811 31.0548 10.0811 31.8222C10.0811 32.5897 10.7033 33.2118 11.4707 33.2118Z"
      fill="white"
    />
  </svg>
);

const footerSections = [
  {
    title: 'Solución',
    items: [
      'Prueba gratis',
      'Integraciones',
      'Números telefónicos',
      'Idiomas disponibles',
      'Centro de llamadas con IA',
      'Plataforma sin código',
      'Preguntas frecuentes',
    ],
  },
  {
    title: 'Plataforma',
    items: [
      'Precios',
      'Marca blanca',
      'Crear cuenta',
      'Iniciar sesión',
    ],
  },
  {
    title: 'Industrias',
    items: [
      'Salud',
      'Comercio electrónico',
      'Call center',
      'Bienes raíces',
      'Servicios',
      'Restaurantes',
      'Legal',
      'Concesionarias',
      'Cobranza',
    ],
  },
  {
    title: 'Recursos',
    items: [
      'Contacto',
      'Blog',
      'Documentación',
      'Estado del sistema',
      'Registro de cambios (Changelog)',
      'Política de privacidad',
      'Términos y condiciones',
    ],
  },
];

const FooterNavSection = ({ 
  title, 
  items,
}: { 
  title: string; 
  items: string[];
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      minWidth: 'max-content',
    }}
  >
    <h3
      style={{
        color: '#FFF',
        fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
        fontSize: 'clamp(14px, 1.2vw, 18px)',
        fontStyle: 'normal',
        fontWeight: 700,
        lineHeight: '158.5%',
        letterSpacing: '0.72px',
        margin: 0,
        marginBottom: 'clamp(10px, 1.1vw, 17px)',
        whiteSpace: 'nowrap',
      }}
    >
      {title}
    </h3>
    
    <ul
      style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
      }}
    >
      {items.map((item, index) => (
        <li key={index}>
          <a
            href="#"
            style={{
              color: '#FFF',
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontSize: 'clamp(14px, 1.2vw, 18px)',
              fontStyle: 'normal',
              fontWeight: 400,
              lineHeight: 'clamp(180%, 2vw, 242%)',
              letterSpacing: '0.72px',
              textDecoration: 'none',
              display: 'block',
              whiteSpace: 'nowrap',
            }}
          >
            {item}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export function FooterSection() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const mobileDescription = "Recibe novedades sobre automatización de llamadas con IA, más consejos, nuevas funciones y ofertas de Elyna directo en tu correo.";
  
  const desktopDescription = "Recibe las últimas noticias, actualizaciones y avances sobre automatización de llamadas con inteligencia artificial. Suscríbete para obtener consejos exclusivos, nuevas funciones de Elyna y ofertas especiales, directo en tu correo.";

  return (
    <footer
      style={{
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at 30% 50%, #FFA133 0%, transparent 60%),
            linear-gradient(135deg, #FE6809 0%, #FFA133 50%, #FE6809 100%)
          `,
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '50%',
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent ${isDesktop ? '4.8%' : '14px'},
            rgba(255, 255, 255, 0.17) ${isDesktop ? '4.8%' : '14px'},
            rgba(255, 255, 255, 0.17) ${isDesktop ? '5%' : '15px'}
          )`,
          backgroundSize: `${isDesktop ? '5%' : '15px'} 100%`,
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: isDesktop ? 'row' : 'column',
            alignItems: isDesktop ? 'flex-start' : 'stretch',
            justifyContent: isDesktop ? 'flex-start' : 'flex-start',
            paddingTop: isDesktop ? 'clamp(80px, 8.7vw, 134px)' : '59px',
            paddingLeft: isDesktop ? 'clamp(40px, 5%, 194px)' : '53px',
            paddingRight: isDesktop ? 'clamp(40px, 5%, 100px)' : '20px',
            minHeight: isDesktop ? 'auto' : '269px',
            gap: isDesktop ? 'clamp(30px, 4vw, 65px)' : '20px',
            flexWrap: isDesktop ? 'wrap' : 'nowrap',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: isDesktop ? 'clamp(15px, 1.9vw, 29.24px)' : '20px',
              flexShrink: 0,
              maxWidth: isDesktop ? 'clamp(200px, 20vw, 300px)' : '205px',
            }}
          >
            <ElynaLogo 
              width={isDesktop ? 'clamp(150px, 16vw, 246.486px)' : '92px'} 
              height={isDesktop ? 'clamp(56px, 6vw, 92.763px)' : '34.624px'} 
            />

            <p
              style={{
                color: '#FFF',
                fontFamily: 'Helvetica, Arial, sans-serif',
                fontSize: isDesktop ? 'clamp(14px, 1.2vw, 18px)' : '15px',
                fontStyle: 'normal',
                fontWeight: 400,
                lineHeight: '112%',
                margin: 0,
              }}
            >
              {isDesktop ? desktopDescription : mobileDescription}
            </p>
          </div>

          {isDesktop && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'flex-start',
                gap: 'clamp(20px, 3vw, 60px)',
                flexWrap: 'wrap',
                flex: 1,
                justifyContent: 'flex-start',
              }}
            >
              {footerSections.map((section, index) => (
                <FooterNavSection
                  key={index}
                  title={section.title}
                  items={section.items}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          width: '100%',
          paddingBottom: '20px',
          marginTop: isDesktop ? 'clamp(30px, 4vw, 60px)' : '40px',
        }}
      >
        <div
          style={{
            width: isDesktop ? 'calc(100% - clamp(100px, 10%, 272.4px))' : '100%',
            height: '1px',
            backgroundColor: 'white',
            opacity: 0.8,
          }}
        />

        <p
          style={{
            color: '#FFF',
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontSize: isDesktop ? 'clamp(16px, 1.6vw, 25px)' : '7.38px',
            fontStyle: 'normal',
            fontWeight: 400,
            lineHeight: '112%',
            margin: 0,
            textAlign: 'center',
          }}
        >
          Copyright ©2025 Todos los derechos reservados Elyna
        </p>
      </div>
    </footer>
  );
}
