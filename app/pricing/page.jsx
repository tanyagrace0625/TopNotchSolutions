import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Pricing from '@/components/Pricing';

export const metadata = {
  title: 'Pricing | TopNotch Solutions',
  description: 'See how TopNotch Solutions scopes custom quotes for design, content, web development, and growth support.',
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Pricing standalone />
      </main>
      <Footer />
    </>
  );
}
