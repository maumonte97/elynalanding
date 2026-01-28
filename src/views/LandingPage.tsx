'use client';

import { Header } from "@/src/components/molecules/Header";
import { HeroSection } from "@/src/components/organisms/HeroSection";
import { LiveDemoSection } from "@/src/components/organisms/liveDemo/LiveDemoSection";
import { TrustStatementSection } from "@/src/components/organisms/TrustStatementSection";
import { ColdCallsSection, FeatureAgendaSection } from "@/src/components/organisms";
import { FeatureSupportSection } from "@/src/components/organisms/FeatureSupportSection";
import { SalesAutomationSection } from "@/src/components/organisms/SalesAutomationSection";
import { UseCasesSection } from "@/src/components/organisms/use-cases";
import { UseCaseCardSection } from "@/src/components/organisms/use-case-card";

import { AgentFeatureSection } from "@/src/components/organisms/AgentFeatureSection";
import { UseCasesCarouselSection } from "@/src/components/organisms/UseCasesCarouselSection";
import { WhiteLabelSection } from "@/src/components/organisms/WhiteLabelSection";
import { IntegrationsSection } from "@/src/components/organisms/IntegrationsSection";
import { PlatformCapabilitiesSection } from "@/src/components/organisms/PlatformCapabilitiesSection";
import { PricingPreviewSection } from "@/src/components/organisms/PricingPreviewSection";
import { PricingSection } from "@/src/components/organisms/PricingSection";
import { FooterSection } from "@/src/components/organisms/FooterSection";

export function LandingPage() {
  const headerActions = [
    { id: "demo", label: "Demo", variant: "primary" as const },
    { id: "login", label: "Login", variant: "secondary" as const },
  ];

  const baseUseCaseItems = [
    {
      icon: '👥',
      title: 'Ventas',
      description: 'Contacta prospectos para ofrecer tus productos o servicios, incrementa ingresos y amplía tu base de clientes sin aumentar tu equipo comercial.'
    },
    {
      icon: '📋',
      title: 'Encuestas y retroalimentación',
      description: 'Realiza encuestas de satisfacción y recopila feedback en tiempo real para mejorar tus servicios y la experiencia del cliente.'
    },
    {
      icon: '💬',
      title: 'Atención al cliente',
      description: 'Ofrece soporte al cliente completamente automatizado gracias a la integración con tu base de datos y responde con precisión.'
    },
    {
      icon: '📞',
      title: 'Confirmación de citas',
      description: 'Gestiona y confirma citas sin intervención humana, ahorrando tiempo y evitando cancelaciones de forma inteligente.'
    }
  ];

  const useCaseItems = [...baseUseCaseItems, ...baseUseCaseItems, ...baseUseCaseItems, ...baseUseCaseItems];

  return (
    <>
      <Header />
      <div>
        <HeroSection />
        <LiveDemoSection />
        <FeatureAgendaSection />
        <FeatureSupportSection />
        <UseCasesSection />
        <UseCaseCardSection />
        <ColdCallsSection />  
        <UseCasesCarouselSection items={useCaseItems} />
        <PricingSection />
        <FooterSection />
        {/* 
        <WhiteLabelSection />
        <IntegrationsSection />
        <PlatformCapabilitiesSection />
        <PricingPreviewSection />
        */}
      </div>
    </>
  );
}