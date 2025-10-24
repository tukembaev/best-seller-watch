'use client';

import { useTranslations } from 'next-intl';
import {
  CreditCard,
  Shield,
  Lock,
  CheckCircle2,
  Bitcoin,
  Smartphone,
  Banknote,
  ShieldCheck,
  AlertCircle,
  Verified,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function PaymentPage() {
  const t = useTranslations('payment');

  const paymentMethods = [
    {
      icon: CreditCard,
      title: t('methods.cards.title'),
      description: t('methods.cards.description'),
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    {
      icon: Smartphone,
      title: t('methods.paypal.title'),
      description: t('methods.paypal.description'),
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
    },
    {
      icon: Bitcoin,
      title: t('methods.crypto.title'),
      description: t('methods.crypto.description'),
      color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    },
    {
      icon: Banknote,
      title: t('methods.financing.title'),
      description: t('methods.financing.description'),
      color: 'bg-green-500/10 text-green-600 dark:text-green-400',
    },
  ];

  const securityFeatures = [
    {
      icon: Lock,
      title: t('security.features.encryption.title'),
      description: t('security.features.encryption.description'),
    },
    {
      icon: ShieldCheck,
      title: t('security.features.pci.title'),
      description: t('security.features.pci.description'),
    },
    {
      icon: AlertCircle,
      title: t('security.features.fraud.title'),
      description: t('security.features.fraud.description'),
    },
    {
      icon: Verified,
      title: t('security.features.verified.title'),
      description: t('security.features.verified.description'),
    },
  ];

  const paymentSteps = [
    {
      number: '01',
      title: t('process.step1.title'),
      description: t('process.step1.description'),
    },
    {
      number: '02',
      title: t('process.step2.title'),
      description: t('process.step2.description'),
    },
    {
      number: '03',
      title: t('process.step3.title'),
      description: t('process.step3.description'),
    },
    {
      number: '04',
      title: t('process.step4.title'),
      description: t('process.step4.description'),
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-background py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4" variant="outline">
              {t('security.badge')}
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {t('pageTitle')}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {t('pageSubtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Payment Methods Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('methods.title')}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              {t('methods.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {paymentMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <div
                  key={index}
                  className="group bg-card border border-border rounded-2xl p-6 sm:p-8 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 w-14 h-14 rounded-xl ${method.color} flex items-center justify-center transition-transform group-hover:scale-110`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">
                        {method.title}
                      </h3>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {method.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('security.title')}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              {t('security.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {securityFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Payment Process Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('process.title')}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              {t('process.description')}
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {paymentSteps.map((step, index) => (
                <div
                  key={index}
                  className="relative bg-card border border-border rounded-2xl p-6 sm:p-8 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                        {step.number}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Money-Back Guarantee Section */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-green-500/10 via-green-500/5 to-background border border-green-500/20 rounded-3xl p-8 sm:p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-6">
                <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <Badge className="mb-4 bg-green-500/10 text-green-700 dark:text-green-300 border-green-500/20">
                {t('guarantee.badge')}
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                {t('guarantee.title')}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                {t('guarantee.description')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
