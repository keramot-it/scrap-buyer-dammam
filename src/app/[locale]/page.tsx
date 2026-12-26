import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildPageMetadata } from '@/lib/seo';
import { Hero } from '@/components/Hero';
import { BenefitsStrip } from '@/components/BenefitsStrip';
import { MaterialShowcase } from '@/components/MaterialShowcase';
import { AboutSection } from '@/components/AboutSection';
import { QuoteSteps } from '@/components/QuoteSteps';
import { WhatsAppQuoteForm } from '@/components/WhatsAppQuoteForm';
import { ServiceAreas } from '@/components/ServiceAreas';
import { MaterialGallery } from '@/components/MaterialGallery';
import { FAQ } from '@/components/FAQ';
import { ContactCTA } from '@/components/ContactCTA';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale,
    path: '/',
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    keywords: dict.meta.keywords,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <BenefitsStrip dict={dict} />
      <MaterialShowcase locale={locale} dict={dict} />
      <AboutSection locale={locale} dict={dict} />
      <QuoteSteps dict={dict} />
      <WhatsAppQuoteForm locale={locale} dict={dict} idPrefix="home-quote" />
      <ServiceAreas locale={locale} dict={dict} />
      <MaterialGallery locale={locale} dict={dict} />
      <FAQ dict={dict} />
      <ContactCTA locale={locale} dict={dict} />
    </>
  );
}
