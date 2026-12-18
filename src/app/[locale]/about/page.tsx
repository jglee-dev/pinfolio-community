import HeroSection from './_components/HeroSection';
import CoreFeatures from './_components/CoreFeatures';
import SocialCallout from './_components/SocialCallout';

export default function AboutPage() {
  return (
    <main className="w-full bg-bg-canvas">
      <HeroSection />
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16">
        <CoreFeatures />
        <SocialCallout />
      </section>
    </main>
  );
}
