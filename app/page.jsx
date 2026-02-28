import HeroSection from '@/components/HeroSection';

/**
 * Home page — renders the full scroll-driven hero.
 * The page body has extra height (400vh) so ScrollTrigger
 * has enough scroll room to animate over.
 */
export default function Home() {
  return (
    <main style={{ height: '400vh' }}>
      <HeroSection />
    </main>
  );
}
