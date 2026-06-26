import Navbar   from '@/components/Navbar';
import Hero     from '@/components/Hero';
import Features from '@/components/Features';
import Pricing  from '@/components/Pricing';
import Proof    from '@/components/Proof';
import Footer   from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero     />
        <Features />
        <Pricing  />
        <Proof    />
      </main>
      <Footer />
    </>
  );
}
