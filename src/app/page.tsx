import Hero from '@/components/landing/Hero';
import ValueProposition from '@/components/landing/ValueProposition';
import SearchFilter from '@/components/landing/SearchFilter';
import PropertyShowcase from '@/components/landing/PropertyShowcase';
import ContactSection from '@/components/landing/ContactSection';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <main>
        <Hero />
        <SearchFilter />
        <ValueProposition />
        <PropertyShowcase />
        <ContactSection />
      </main>
    </div>
  );
}
