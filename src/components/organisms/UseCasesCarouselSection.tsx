'use client';

import { useState } from 'react';
import { UseCaseCard } from './UseCaseCard';
import { NavigationButtons } from '@/src/components/atoms/NavigationButtons';
import { motion } from 'framer-motion';

interface UseCaseItem {
    icon: React.ReactNode;
    title: string;
    description: string;
}

interface UseCasesCarouselSectionProps {
    items: UseCaseItem[];
}

export function UseCasesCarouselSection({ items }: UseCasesCarouselSectionProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const maxIndex = Math.max(0, items.length - 2);
    const isPrevDisabled = currentIndex === 0;
    const isNextDisabled = currentIndex === maxIndex;

    const handlePrev = () => {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
    };

    return (
        <section
            style={{
                width: '100%',
                padding: '3rem 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(to bottom, rgba(255, 161, 51, 1) 0% ,rgba(255, 255, 255, 1) 100% )',
                position: 'relative',
                minHeight: 'auto'
            }}
        >
            <div
                style={{
                    width: '100%',
                    maxWidth: '900px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2rem',
                    paddingLeft: '18px',
                    paddingRight: '18px'
                }}
            >
                {/* Title */}
                <div style={{ textAlign: 'center' }}>
                    <h2
                        style={{
                            fontFamily: 'Aeonik, Helvetica, Arial, sans-serif',
                            fontWeight: 400,
                            fontSize: '32px',
                            lineHeight: '120%',
                            margin: 0,
                            color: '#000000'
                        }}
                    >
                        Casos de <span style={{ fontWeight: 700 }}>uso infinitos</span>
                    </h2>
                </div>

                {/* Tabs */}
                <div
                    style={{
                        display: 'flex',
                        gap: '1rem',
                        justifyContent: 'center',
                        alignItems: 'center',
                        backgroundColor: '#FFFFFF',
                        padding: '1rem',
                        borderRadius: '7px',
                        maxHeight: "55px"
                    }}
                >
                    <button
                        style={{
                            backgroundColor: '#FFA133',
                            color: '#FFFFFF',
                            border: 'none',
                            borderRadius: '12px',
                            padding: '0 1.5rem',
                            fontSize: '14px',
                            fontWeight: 600,
                            fontFamily: 'Helvetica, Arial, sans-serif',
                            cursor: 'pointer',
                            maxHeight: "25px"
                        }}
                    >
                        poner nombre
                    </button>
                    <button
                        style={{
                            backgroundColor: '#E0E0E0',
                            color: '#000000',
                            border: 'none',
                            borderRadius: '12px',
                            padding: '0 1.5rem',
                            fontSize: '14px',
                            fontWeight: 600,
                            fontFamily: 'Helvetica, Arial, sans-serif',
                            cursor: 'pointer',
                            maxHeight: "25px"
                        }}
                    >
                        poner nombre
                    </button>
                </div>

                {/* Carousel */}
                <div
                    style={{
                        display: 'flex',
                        gap: '12px',
                        justifyContent: 'flex-start',
                        overflow: 'hidden',
                        position: 'relative',
                        width: '100%',
                        maxWidth: '450px'
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            gap: '12px',
                            transition: 'transform 0.5s ease-in-out',
                            transform: `translateX(-${currentIndex * 209}px)`
                        }}
                    >
                        {items.map((item, index) => (
                            <UseCaseCard
                                key={index}
                                icon={item.icon}
                                title={item.title}
                                description={item.description}
                            />
                        ))}
                    </div>
                </div>

                <motion.div
                    style={{
                        position: 'absolute',
                        bottom: 50,
                        left: 0,
                        zIndex: 0,
                        width: '55px',
                        height: '55px',
                        borderRadius: '50%',
                        background: 'linear-gradient(to bottom, rgba(255, 161, 51, 1) 0%, rgba(255, 255, 255, 1) 100%)'
                    }}
                    animate={{ y: [0, 20, 0] }}
                    transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
                />

                {/* Navigation Arrows */}
                <NavigationButtons
                    onPrev={handlePrev}
                    onNext={handleNext}
                    variant="carousel"
                    size="lg"
                    gap="12px"
                    isPrevDisabled={isPrevDisabled}
                    isNextDisabled={isNextDisabled}
                />
            </div>
        </section>
    );
}
