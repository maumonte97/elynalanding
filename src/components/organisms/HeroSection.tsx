import { colors } from "@/src/design-system";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useIsDesktop, useScrollReveal } from "@/src/shared/hooks";

export function HeroSection() {
  const isDesktop = useIsDesktop();
  const mobileOptions = ["Clínicas", "Seguros", "Contactos"];
  
  // Scroll reveal hooks para diferentes elementos
  const titleReveal = useScrollReveal<HTMLHeadingElement>({ delay: 500 });
  const buttonsReveal = useScrollReveal<HTMLDivElement>({ delay: 1200 });
  const descriptionReveal = useScrollReveal<HTMLParagraphElement>({ delay: 2000 });
  
  // Desktop button options - una palabra por botón
  const desktopButtonOptions = [
    "Clínicas",
    "Seguros",
    "Tiendas"
  ];

  const [displayedText, setDisplayedText] = useState("");
  const [optionIndex, setOptionIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [currentButtonIndex, setCurrentButtonIndex] = useState(0);
  const currentOption = mobileOptions[optionIndex];

  // Desktop button animation states
  const [desktopButtonStates, setDesktopButtonStates] = useState(
    desktopButtonOptions.map(() => ({ displayedText: "" }))
  );

  // Mobile animation
  useEffect(() => {
    if (isDesktop) return;
    
    const timer = setTimeout(() => {
      if (charIndex < currentOption.length) {
        setDisplayedText(currentOption.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else {
        const delayTimer = setTimeout(() => {
          setOptionIndex((optionIndex + 1) % mobileOptions.length);
          setCharIndex(0);
          setDisplayedText("");
        }, 2000);
        return () => clearTimeout(delayTimer);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [charIndex, optionIndex, currentOption, isDesktop, mobileOptions.length]);

  // Desktop button animation
  useEffect(() => {
    if (!isDesktop) return;

    const word = desktopButtonOptions[currentButtonIndex];
    const currentState = desktopButtonStates[currentButtonIndex];
    
    // Si ya terminó esta palabra, pasar a la siguiente
    if (currentState.displayedText === word) {
      const timer = setTimeout(() => {
        setCurrentButtonIndex((prev) => (prev + 1) % desktopButtonOptions.length);
        // Reset el estado de todos los botones cuando regresamos al inicio
        if (currentButtonIndex === desktopButtonOptions.length - 1) {
          setDesktopButtonStates(
            desktopButtonOptions.map(() => ({ displayedText: "" }))
          );
        }
      }, 1000); // Esperar 1 segundo antes de pasar al siguiente
      return () => clearTimeout(timer);
    }

    // Escribir letra por letra
    const timer = setTimeout(() => {
      setDesktopButtonStates(prev => {
        const newStates = [...prev];
        newStates[currentButtonIndex] = {
          displayedText: word.substring(0, currentState.displayedText.length + 1)
        };
        return newStates;
      });
    }, 150); // Velocidad lenta de escritura

    return () => clearTimeout(timer);
  }, [desktopButtonStates, currentButtonIndex, isDesktop, desktopButtonOptions]);

  return (
    <section
      style={{
        width: "100%",
        minHeight: "100vh",
        marginBottom: "40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(ellipse 94% 94% at 100% 0%, rgba(254,104,9,1) 0%, rgba(255,161,51,1) 95%)",
        position: "relative",
        top: "64px",
        overflow: "visible",
        paddingBottom: "2rem"
      }}
    >
      <h1 
        ref={titleReveal.ref}
        className="font-primary text-3xl font-bold text-white text-center mb-4" 
        style={{ 
          fontSize: isDesktop ? '50px' : '30px', 
          paddingTop: isDesktop ? '0' : '20px', 
          paddingLeft: '20px', 
          paddingRight: '20px', 
          paddingBottom: '0', 
          lineHeight: '1.2', 
          textAlign: 'center',
          ...titleReveal.animationStyles
        }}
      >
        {
          isDesktop ? (
            <>
              Haz llamadas telefónicas
              <br />
              <span className="font-normal">con IA que suenen humanas</span>
            </>
          ) : (
            <>Llamadas con IA <span className="font-normal">que suenan humanas.</span></>
          )
        }
      </h1>
      {/* Círculo decorativo superior izquierdo */}
      <motion.div
        animate={{
          y: [0, -15, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          position: "absolute",
          top: "20px",
          left: "10px",
          width: "240px",
          height: "240px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.08)",
          zIndex: 0,
        }}
      />
      {/* Círculo decorativo inferior derecho */}
      <motion.div
        animate={{
          y: [0, 10, 0]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          position: "absolute",
          top: "112px",
          right: "60px",
          width: isDesktop ? "237px" : "27px",
          height: isDesktop ? "237px" : "27px",
          borderRadius: "50%",
          backgroundColor: "rgba(255, 255, 255, 0.5)",
          zIndex: 1,
        }}
      />
      {/* Círculo decorativo adicional - Solo en desktop */}
      {isDesktop && (
        <motion.div
          animate={{
            y: [0, -12, 0]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            position: "absolute",
            top: "80px",
            left: "320px",
            width: "46px",
            height: "46px",
            borderRadius: "50%",
            backgroundColor: "rgba(255, 255, 255, 0.4)",
            zIndex: 1,
          }}
        />
      )}
      {/* Botones de opciones - Desktop: 3 visibles, Mobile: 1 animado */}
      {isDesktop ? (
        <div 
          ref={buttonsReveal.ref}
          className="relative z-10 flex gap-4 mb-5"
          style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            padding: '0 2rem',
            marginTop: '1.5rem',
            ...buttonsReveal.animationStyles
          }}
        >
          {desktopButtonOptions.map((word, buttonIndex) => (
            <div
              key={buttonIndex}
              className="px-6 py-2 rounded-full h-10 flex items-center justify-center font-medium text-sm"
              style={{
                border: "2px solid rgba(255, 255, 255, 0.41)",
                backgroundColor: "transparent",
                minWidth: "120px"
              }}
            >
              <style>{`
                .typing-cursor-${buttonIndex} {
                  animation: blink 1s infinite;
                  display: inline-block;
                  width: 2px;
                  height: 1em;
                  background-color: rgba(255, 255, 255, 1);
                  margin-left: 4px;
                }
                @keyframes blink {
                  0%, 49% { opacity: 1; }
                  50%, 100% { opacity: 0; }
                }
              `}</style>
              <span 
                className="text-white font-primary"
                style={{
                  fontSize: "22px",
                  fontWeight: 400,
                  whiteSpace: 'nowrap'
                }}
              >
                {desktopButtonStates[buttonIndex].displayedText}
                {desktopButtonStates[buttonIndex].displayedText.length < word.length && 
                  <span className={`typing-cursor-${buttonIndex}`}></span>
                }
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div 
          ref={buttonsReveal.ref}
          className="relative z-10 px-6 py-2 mb-5 rounded-full min-w-42 h-10 flex items-center justify-center font-medium text-sm"
          style={{ 
            border: "2px solid rgba(255, 255, 255, 0.41)",
            backgroundColor: "transparent",
            ...buttonsReveal.animationStyles
          }}
        >
          <style>{`
            @keyframes blink {
              0%, 49% { opacity: 1; }
              50%, 100% { opacity: 0; }
            }
            .typing-cursor {
              animation: blink 1s infinite;
              display: inline-block;
              width: 2px;
              height: 1em;
              background-color: rgba(255, 255, 255, 1);
              margin-left: 4px;
            }
          `}</style>
          <span 
            className="text-white font-primary"
            style={{
              fontSize: "22px",
              fontWeight: 400
            }}
          >
            {displayedText}
            {charIndex <= currentOption.length && <span className="typing-cursor"></span>}
          </span>
        </div>
      )}

      <p 
        ref={descriptionReveal.ref}
        className="font-secondary relative z-10 text-white text-center leading-tight" 
        style={{ 
          maxWidth: isDesktop ? "600px" : "280px", 
          marginTop: isDesktop ? "1.5rem" : "16px", 
          paddingLeft: "20px", 
          paddingRight: "20px",
          ...descriptionReveal.animationStyles
        }}
      >
        <span className="font-bold" >Elyna: llamadas con IA que agendan, </span>
        <span className="font-normal" >califican y atienden en 100+ idiomas, con integraciones y cumplimiento total.</span>
      </p>
    </section>
  );
}
