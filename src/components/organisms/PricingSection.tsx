'use client';

import { useState, useEffect } from 'react';

interface PlanFeature {
  text: string;
  highlight?: string;
  included?: boolean;
}

interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: PlanFeature[];
  buttonText: string;
  buttonColor?: 'orange' | 'black' | 'orange-light' | 'orange-dark';
  borderColor?: 'orange' | 'black' | 'orange-light' | 'orange-dark';
}

const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Plan Starter',
    price: 47,
    period: '/Mo',
    description: 'Empieza automatizando llamadas con un Agente IA.',
    buttonText: 'Purchase plan →',
    buttonColor: 'orange',
    borderColor: 'orange',
    features: [
      { text: '120 minutos incluidos, después', highlight: '$0.39 por minuto extra' },
      { text: '1 asistente', highlight: '' },
      { text: '1 campaña outbound', highlight: '' },
      { text: 'Llamadas en paralelo', highlight: '', included: false },
      { text: '1 voz clonada', highlight: '' },
      { text: '800 ejecuciones mensuales en la plataforma no-code', highlight: '' },
      { text: 'Sin bases de conocimiento (knowledge bases)', highlight: '', included: false },
      { text: 'Sin herramientas durante la llamada (mid-call tools)', highlight: '', included: false },
      { text: 'Números telefónicos propios', highlight: 'ilimitados' },
      { text: 'Sin widget web', highlight: '', included: false },
      { text: 'Idiomas secundarios disponibles', highlight: '' },
      { text: 'Plataforma de automatización incluida', highlight: '' },
      { text: 'Integraciones con calendarios', highlight: '' },
      { text: 'Sin dashboards personalizados', highlight: '', included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Plan Pro',
    price: 224,
    period: '/Mo',
    description: 'Para PYMES automatizando llamadas entrantes y salientes.',
    buttonText: 'Purchase plan →',
    buttonColor: 'orange-light',
    borderColor: 'orange-light',
    features: [
      { text: '700 minutos incluidos, después', highlight: '$0.32 por minuto extra' },
      { text: '5 asistentes', highlight: '' },
      { text: '5 campañas outbound', highlight: '' },
      { text: '3 llamadas en paralelo', highlight: '' },
      { text: '5 voces clonadas', highlight: '' },
      { text: '7,000 ejecuciones mensuales en la plataforma no-code', highlight: '' },
      { text: '1 base de conocimiento', highlight: '' },
      { text: '5 herramientas para uso durante la llamada (mid-call tools)', highlight: '' },
      { text: 'Números telefónicos propios', highlight: 'ilimitados' },
      { text: 'Widget web', highlight: '' },
      { text: 'Idiomas secundarios', highlight: '' },
      { text: 'Plataforma de automatización', highlight: '' },
      { text: 'Integraciones con calendarios', highlight: '' },
      { text: 'Dashboards personalizados no incluidos', highlight: '', included: false },
    ],
  },
  {
    id: 'business-pro',
    name: 'Plan Business Pro',
    price: 476,
    period: '/Mo',
    description: 'Ideal para empresas y agencias que operan alto volumen de llamadas con AI.',
    buttonText: 'Purchase plan →',
    buttonColor: 'black',
    borderColor: 'black',
    features: [
      { text: '1700 minutos incluidos, después', highlight: '$0.28 por minuto extra' },
      { text: '10 asistentes', highlight: '' },
      { text: '10 campañas outbound', highlight: '' },
      { text: '10 llamadas en paralelo', highlight: '' },
      { text: '10 voces clonadas', highlight: '' },
      { text: '20,000 ejecuciones mensuales en la plataforma no-code', highlight: '' },
      { text: '3 base de conocimiento', highlight: '' },
      { text: '20 herramientas para uso durante la llamada (mid-call tools)', highlight: '' },
      { text: 'Números telefónicos propios', highlight: 'ilimitados' },
      { text: 'Widget web', highlight: '' },
      { text: 'Idiomas secundarios', highlight: '' },
      { text: 'Plataforma de automatización', highlight: '' },
      { text: 'Integraciones con calendarios', highlight: '' },
      { text: 'Dashboards personalizados', highlight: '' },
    ],
  },
  {
    id: 'enterprise',
    name: 'Plan Enterprise',
    price: 1035,
    period: '/Mo',
    description: 'Para empresas y agencias que operan alto volumen de llamadas y requieren asistencia 1 on 1.',
    buttonText: 'Purchase plan →',
    buttonColor: 'orange',
    borderColor: 'orange',
    features: [
      { text: '4500 minutos incluidos, después', highlight: '$0.25 por minuto extra' },
      { text: 'Asistentes', highlight: 'ilimitados' },
      { text: 'Ilimitado campañas outbound', highlight: '' },
      { text: 'Campañas outbound', highlight: 'ilimitadas' },
      { text: 'Llamadas simultáneas', highlight: 'ilimitadas' },
      { text: 'Voces clonadas', highlight: 'ilimitadas' },
      { text: 'Ejecuciones mensuales', highlight: 'ilimitadas en la plataforma no-code' },
      { text: 'Bases de conocimiento', highlight: 'ilimitadas' },
      { text: 'Herramientas durante la llamada (mid-call tools)', highlight: 'ilimitadas' },
      { text: 'Números telefónicos propios', highlight: 'ilimitados' },
      { text: 'Widget web', highlight: '' },
      { text: 'Idiomas secundarios', highlight: '' },
      { text: 'Plataforma de automatización', highlight: '' },
      { text: 'Integraciones con calendarios', highlight: '' },
      { text: 'Dashboards personalizados', highlight: '' },
      { text: 'Gerente de cuenta para reuniones 1 a 1 y soporte', highlight: '' },
    ],
  },
];

const getBorderColor = (borderColor?: string) => {
  switch (borderColor) {
    case 'black': return '#000000';
    case 'orange-light': return '#FFA133';
    case 'orange-dark': return '#FE6809';
    default: return '#F97316';
  }
};

const getButtonColor = (buttonColor?: string) => {
  switch (buttonColor) {
    case 'black': return '#000000';
    case 'orange-light': return '#FFA133';
    case 'orange-dark': return '#FE6809';
    default: return '#F97316';
  }
};

const CheckmarkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="12"
    viewBox="0 0 13 12"
    fill="none"
    style={{ flexShrink: 0, marginTop: '3px' }}
  >
    <path
      d="M12.8431 1.11854C10.3132 4.01991 7.93808 7.44457 6.07606 10.8829C5.68765 11.6007 4.94888 12.0322 4.16025 11.9966C4.15368 11.9966 4.14581 11.9966 4.13925 11.9966C3.37292 11.9651 2.6827 11.4966 2.34678 10.7774C1.75498 9.51169 0.904668 8.16785 0.146215 7.03772C-0.131972 6.62265 0.000560133 6.04868 0.427026 5.80758C0.436212 5.8021 0.444085 5.79799 0.45327 5.79251C1.49778 5.20347 2.80343 5.56511 3.43197 6.6158C3.6603 6.99662 3.87681 7.38566 4.08283 7.78155C5.82281 5.25827 7.78324 2.91854 9.92344 0.808951C10.6386 0.103471 11.6319 -0.149953 12.5465 0.085663C12.9874 0.199362 13.1488 0.767855 12.8431 1.11991V1.11854Z"
      fill="#51AA4D"
    />
  </svg>
);

const CrossIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="11"
    height="11"
    viewBox="0 0 11 11"
    fill="none"
    style={{ flexShrink: 0, marginTop: '4px' }}
  >
    <g clipPath="url(#clip0_cross)">
      <path
        d="M11 1.99484L9.00516 0L5.50023 3.50492L1.99484 0L0 1.99484L3.50492 5.50023L0 9.00516L1.99484 11L5.50023 7.49508L9.00516 11L11 9.00516L7.49508 5.50023L11 1.99484Z"
        fill="#FF270E"
      />
    </g>
    <defs>
      <clipPath id="clip0_cross">
        <rect width="11" height="11" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const FeaturesList = ({ features, isDesktop }: { features: PlanFeature[]; isDesktop: boolean }) => (
  <ul
    style={{
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: isDesktop ? '10px' : '12px',
    }}
  >
    {features.map((feature, index) => (
      <li
        key={index}
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px',
        }}
      >
        {feature.included === false ? <CrossIcon /> : <CheckmarkIcon />}
        <span
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontSize: isDesktop ? '13px' : '14px',
            lineHeight: '1.4',
            color: '#000000',
            fontWeight: 700,
          }}
        >
          {feature.highlight ? (
            <>
              {feature.text}{' '}
              {feature.highlight}
            </>
          ) : (
            feature.text
          )}
        </span>
      </li>
    ))}
  </ul>
);

const DesktopPlanCard = ({ plan, billingPeriod }: { plan: Plan; billingPeriod: 'monthly' | 'annual' }) => (
  <div
    style={{
      width: '340px',
      minHeight: '1147px',
      backgroundColor: '#FFFFFF',
      borderRadius: '22.638px',
      border: `5px solid ${getBorderColor(plan.borderColor)}`,
      padding: '30px 25px',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    }}
  >
    <h3
      style={{
        fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
        fontWeight: 700,
        fontSize: '22px',
        color: '#000000',
        marginBottom: '12px',
      }}
    >
      {plan.name}
    </h3>

    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        marginBottom: '12px',
      }}
    >
      <span
        style={{
          fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
          fontWeight: 400,
          fontSize: '48px',
          color: '#000000',
          lineHeight: 1,
        }}
      >
        $
      </span>
      <span
        style={{
          fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
          fontWeight: 700,
          fontSize: '48px',
          color: '#000000',
          lineHeight: 1,
        }}
      >
        {billingPeriod === 'annual' ? Math.round(plan.price * 10 / 12) : plan.price}
      </span>
      <span
        style={{
          fontFamily: 'Montserrat, Helvetica, Arial, sans-serif',
          fontSize: '16px',
          fontWeight: 700,
          color: 'rgba(0, 0, 0, 0.75)',
          marginLeft: '2px',
        }}
      >
        {plan.period}
      </span>
    </div>

    <p
      style={{
        fontFamily: 'Helvetica, Arial, sans-serif',
        fontSize: '15px',
        fontWeight: 300,
        lineHeight: '1.4',
        color: '#000000',
        marginBottom: '24px',
        minHeight: '60px',
      }}
    >
      {plan.description}
    </p>

    <button
      style={{
        width: '100%',
        height: '48px',
        backgroundColor: getButtonColor(plan.buttonColor),
        border: 'none',
        borderRadius: '16px',
        color: '#FFFFFF',
        fontFamily: 'Montserrat, Helvetica, Arial, sans-serif',
        fontSize: '16px',
        fontWeight: 700,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '24px',
      }}
    >
      {plan.buttonText}
    </button>

    <p
      style={{
        fontFamily: 'Helvetica, Arial, sans-serif',
        fontSize: '14px',
        fontWeight: 700,
        color: '#000000',
        marginBottom: '16px',
      }}
    >
      Incluye:
    </p>

    <FeaturesList features={plan.features} isDesktop={true} />
  </div>
);

export function PricingSection() {
  const [currentPlanIndex, setCurrentPlanIndex] = useState(0);
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 1200);
    };
    
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, []);

  const currentPlan = plans[currentPlanIndex];

  const goToPreviousPlan = () => {
    setCurrentPlanIndex((prev) => (prev === 0 ? plans.length - 1 : prev - 1));
    setIsExpanded(false);
  };

  const goToNextPlan = () => {
    setCurrentPlanIndex((prev) => (prev === plans.length - 1 ? 0 : prev + 1));
    setIsExpanded(false);
  };

  return (
    <section
      style={{
        width: '100%',
        padding: isDesktop ? '4rem 2rem' : '3rem 1.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
      }}
    >
      <h2
        style={{
          maxWidth: isDesktop ? '1000px' : '320px',
          fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
          fontWeight: 400,
          fontSize: isDesktop ? '70px' : '24px',
          lineHeight: isDesktop ? '102%' : '28px',
          textAlign: 'center',
          color: '#000000',
          marginBottom: isDesktop ? '20px' : '12px',
        }}
      >
        ¿Listo para{' '}
        <span style={{ color: '#F97316', fontWeight: 700 }}>automatizar</span>
        {' '}tus llamadas telefónicas con IA?
      </h2>

      <p
        style={{
          maxWidth: isDesktop ? '800px' : '384px',
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontSize: isDesktop ? '25px' : '14px',
          lineHeight: '102%',
          fontWeight: 400,
          textAlign: 'center',
          color: '#000000',
          marginBottom: '32px',
        }}
      >
        Conoce todos los planes y elige la opción ideal para tu negocio.
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: isDesktop ? '12px' : '8px',
          marginBottom: '40px',
        }}
      >
        <button
          onClick={() => setBillingPeriod('monthly')}
          style={{
            padding: '0',
            width: isDesktop ? '138px' : '73px',
            height: isDesktop ? '38px' : '17px',
            borderRadius: isDesktop ? '19px' : '8px',
            border: 'none',
            backgroundColor: billingPeriod === 'monthly' ? '#FB923C' : 'transparent',
            color: billingPeriod === 'monthly' ? '#FFFFFF' : '#000000',
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontSize: isDesktop ? '25px' : '14px',
            fontWeight: 700,
            lineHeight: '102%',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          Mensual
        </button>

        <div
          style={{
            width: '2px',
            height: isDesktop ? '24px' : '16px',
            backgroundColor: '#000000',
          }}
        />

        <button
          onClick={() => setBillingPeriod('annual')}
          style={{
            padding: isDesktop ? '4px 10px' : '1px 6px',
            borderRadius: isDesktop ? '19px' : '8px',
            border: 'none',
            backgroundColor: billingPeriod === 'annual' ? '#FB923C' : 'transparent',
            color: billingPeriod === 'annual' ? '#FFFFFF' : '#000000',
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontSize: isDesktop ? '25px' : '14px',
            fontWeight: 400,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          Anual (2 meses gratis)
        </button>
      </div>

      {isDesktop ? (
        <div
          style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          {plans.map((plan) => (
            <DesktopPlanCard key={plan.id} plan={plan} billingPeriod={billingPeriod} />
          ))}
        </div>
      ) : (
        <div
          style={{
            width: '309px',
            minHeight: '327px',
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            border: `5px solid ${getBorderColor(currentPlan.borderColor)}`,
            padding: '24px',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              display: 'flex',
              gap: '8px',
            }}
          >
            <button
              onClick={goToPreviousPlan}
              disabled={currentPlanIndex === 0}
              style={{
                width: '17px',
                height: '17px',
                padding: 0,
                border: 'none',
                backgroundColor: 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: currentPlanIndex === 0 ? 'default' : 'pointer',
              }}
              aria-label="Plan anterior"
            >
              {currentPlanIndex === 0 ? (
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                  <g opacity="0.5">
                    <path d="M8.5 17C3.8 17 0 13.2 0 8.5C0 3.8 3.8 0 8.5 0C13.2 0 17 3.8 17 8.5C17 13.2 13.2 17 8.5 17ZM8.5 1C4.35 1 1 4.35 1 8.5C1 12.65 4.35 16 8.5 16C12.65 16 16 12.65 16 8.5C16 4.35 12.65 1 8.5 1Z" fill="black"/>
                    <path d="M8.65005 13.3504L3.80005 8.50039L8.65005 3.65039L9.35005 4.35039L5.20005 8.50039L9.35005 12.6504L8.65005 13.3504Z" fill="black"/>
                    <path d="M4.5 8H13V9H4.5V8Z" fill="black"/>
                  </g>
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" style={{ transform: 'scaleX(-1)' }}>
                  <path d="M8.5 0C13.2 0 17 3.8 17 8.5C17 13.2 13.2 17 8.5 17C3.8 17 0 13.2 0 8.5C0 3.8 3.8 0 8.5 0ZM8.5 16C12.65 16 16 12.65 16 8.5C16 4.35 12.65 1 8.5 1C4.35 1 1 4.35 1 8.5C1 12.65 4.35 16 8.5 16Z" fill="black"/>
                  <path d="M8.35001 3.64961L13.2 8.49961L8.35001 13.3496L7.65001 12.6496L11.8 8.49961L7.65001 4.34961L8.35001 3.64961Z" fill="black"/>
                  <path d="M12.5001 9L4.00006 9V8L12.5001 8V9Z" fill="black"/>
                </svg>
              )}
            </button>
            <button
              onClick={goToNextPlan}
              disabled={currentPlanIndex === plans.length - 1}
              style={{
                width: '17px',
                height: '17px',
                padding: 0,
                border: 'none',
                backgroundColor: 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: currentPlanIndex === plans.length - 1 ? 'default' : 'pointer',
              }}
              aria-label="Siguiente plan"
            >
              {currentPlanIndex === plans.length - 1 ? (
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" style={{ transform: 'scaleX(-1)' }}>
                  <g opacity="0.5">
                    <path d="M8.5 17C3.8 17 0 13.2 0 8.5C0 3.8 3.8 0 8.5 0C13.2 0 17 3.8 17 8.5C17 13.2 13.2 17 8.5 17ZM8.5 1C4.35 1 1 4.35 1 8.5C1 12.65 4.35 16 8.5 16C12.65 16 16 12.65 16 8.5C16 4.35 12.65 1 8.5 1Z" fill="black"/>
                    <path d="M8.65005 13.3504L3.80005 8.50039L8.65005 3.65039L9.35005 4.35039L5.20005 8.50039L9.35005 12.6504L8.65005 13.3504Z" fill="black"/>
                    <path d="M4.5 8H13V9H4.5V8Z" fill="black"/>
                  </g>
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                  <path d="M8.5 0C13.2 0 17 3.8 17 8.5C17 13.2 13.2 17 8.5 17C3.8 17 0 13.2 0 8.5C0 3.8 3.8 0 8.5 0ZM8.5 16C12.65 16 16 12.65 16 8.5C16 4.35 12.65 1 8.5 1C4.35 1 1 4.35 1 8.5C1 12.65 4.35 16 8.5 16Z" fill="black"/>
                  <path d="M8.35001 3.64961L13.2 8.49961L8.35001 13.3496L7.65001 12.6496L11.8 8.49961L7.65001 4.34961L8.35001 3.64961Z" fill="black"/>
                  <path d="M12.5001 9L4.00006 9V8L12.5001 8V9Z" fill="black"/>
                </svg>
              )}
            </button>
          </div>

          <h3
            style={{
              fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
              fontWeight: 700,
              fontSize: '20px',
              color: '#000000',
              marginBottom: '8px',
            }}
          >
            {currentPlan.name}
          </h3>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              marginBottom: '12px',
            }}
          >
            <span
              style={{
                fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
                fontWeight: 400,
                fontSize: '48px',
                color: '#000000',
                lineHeight: 1,
              }}
            >
              $
            </span>
            <span
              style={{
                fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
                fontWeight: 700,
                fontSize: '48px',
                color: '#000000',
                lineHeight: 1,
              }}
            >
              {billingPeriod === 'annual' ? Math.round(currentPlan.price * 10 / 12) : currentPlan.price}
            </span>
            <span
              style={{
                fontFamily: 'Montserrat, Helvetica, Arial, sans-serif',
                fontSize: '16px',
                fontWeight: 700,
                color: 'rgba(0, 0, 0, 0.75)',
                marginLeft: '2px',
              }}
            >
              {currentPlan.period}
            </span>
          </div>

          <p
            style={{
              width: '240px',
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontSize: '18px',
              fontWeight: 300,
              lineHeight: '1.3',
              textAlign: 'center',
              color: '#000000',
              marginBottom: '20px',
            }}
          >
            {currentPlan.description}
          </p>

          <button
            style={{
              width: '240px',
              height: '48px',
              backgroundColor: getButtonColor(currentPlan.buttonColor),
              border: 'none',
              borderRadius: '16px',
              color: '#FFFFFF',
              fontFamily: 'Montserrat, Helvetica, Arial, sans-serif',
              fontSize: '18px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '12px',
            }}
          >
            {currentPlan.buttonText}
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
              width: '240px',
              height: '44px',
              backgroundColor: 'transparent',
              border: '1.55px solid #1C1917',
              borderRadius: '10.33px',
              color: '#000000',
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontSize: '14px',
              fontWeight: 400,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            Lista completa de funciones
            <svg
              width="10"
              height="6"
              viewBox="0 0 10 6"
              fill="none"
              style={{
                transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
              }}
            >
              <path
                d="M1 1L5 5L9 1"
                stroke="#000000"
                strokeWidth="1.27"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {isExpanded && (
            <div
              style={{
                marginTop: '20px',
                paddingTop: '20px',
                borderTop: '1px solid #E5E5E5',
              }}
            >
              <FeaturesList features={currentPlan.features} isDesktop={false} />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
